import net from "node:net";
import tls from "node:tls";
import { randomUUID } from "node:crypto";
import { once } from "node:events";

const encode = (text: string) => Buffer.from(text).toString("base64");

// Keep each encoded word under 75 characters without splitting UTF-8 sequences.
function encodeSubject(subject: string) {
  const words: string[] = [];
  let chunk = "";
  for (const char of subject) {
    if (Buffer.byteLength(chunk + char) > 42) {
      words.push(encode(chunk));
      chunk = "";
    }
    chunk += char;
  }
  words.push(encode(chunk));
  return words.map(word => "=?UTF-8?B?" + word + "?=").join("\r\n ");
}

class SmtpRejection extends Error {}

type Mail = {
  host: string; user: string; password: string; from: string;
  recipient: string; reply: string; subject: string; text: string;
};

// One command at a time. Require a complete final reply, including after DATA.
function exchange(socket: net.Socket, expected: number, command?: string) {
  return new Promise<string>((resolve, reject) => {
    let response = "";
    function finish(ok = false, error = new Error("SMTP failed")) {
      socket.off("data", receive);
      socket.off("close", closed);
      if (ok) resolve(response);
      else reject(error);
    }
    function closed() { finish(); }
    function receive(chunk: Buffer) {
      response += chunk.toString("ascii");
      if (response.length > 16384) return finish();
      if (!response.endsWith("\r\n")) return;
      const lines = response.slice(0, -2).split("\r\n");
      const code = lines[0].slice(0, 3);
      if (/^[45]\d\d$/.test(code) && lines.at(-1)?.startsWith(code + " ") &&
          lines.slice(0, -1).every(line => line.startsWith(code + "-"))) {
        return finish(false, new SmtpRejection());
      }
      if (lines.every(line => line.startsWith(expected + "-"))) return;
      finish(!!lines.pop()?.startsWith(expected + " ") && lines.every(line => line.startsWith(expected + "-")));
    }
    if (socket.destroyed) return closed();
    socket.once("close", closed);
    socket.on("data", receive);
    if (command !== undefined) socket.write(command + "\r\n");
  });
}

export async function sendSmtp(mail: Mail) {
  const secure = process.env.SMTP_SECURE === "true" ||
    (!process.env.SMTP_SECURE && process.env.SMTP_PORT === "465");
  const port = Number(process.env.SMTP_PORT || (secure ? 465 : 587));
  const { host, user, password, from, recipient, reply, text } = mail;
  const options = { host, port, servername: host, rejectUnauthorized: true, minVersion: "TLSv1.2" } as const;
  let socket: net.Socket = secure ? tls.connect(options) : net.connect({ host, port });
  // Socket errors close the connection and reject the pending exchange.
  socket.on("error", () => {});
  const timeout = setTimeout(() => socket.destroy(new Error("SMTP timeout")), 8000);
  const hello = "EHLO chinafreeweight.com";
  try {
    await exchange(socket, 220);
    if (!secure) {
      await exchange(socket, 250, hello);
      await exchange(socket, 220, "STARTTLS");
      socket = tls.connect({ ...options, socket });
      socket.on("error", () => {});
      await once(socket, "secureConnect");
    }
    const capabilities = await exchange(socket, 250, hello);
    if (/^250[ -]AUTH .*\bPLAIN\b/im.test(capabilities)) {
      await exchange(socket, 235, "AUTH PLAIN " + encode("\0" + user + "\0" + password));
    } else {
      await exchange(socket, 334, "AUTH LOGIN");
      await exchange(socket, 334, encode(user));
      await exchange(socket, 235, encode(password));
    }
    await exchange(socket, 250, "MAIL FROM:<" + from + ">");
    await exchange(socket, 250, "RCPT TO:<" + recipient + ">");
    await exchange(socket, 354, "DATA");
    // Base64 keeps untrusted body lines out of SMTP framing and headers.
    const message = [
      "From: " + from, "To: " + recipient, "Reply-To: " + reply,
      "Subject: " + encodeSubject(mail.subject), "Date: " + new Date().toUTCString(),
      "Message-ID: <" + randomUUID() + "@chinafreeweight.com>",
      "MIME-Version: 1.0", "Content-Type: text/plain; charset=UTF-8",
      "Content-Transfer-Encoding: base64", "", encode(text).match(/.{1,76}/g)?.join("\r\n"), "."
    ].join("\r\n");
    await exchange(socket, 250, message);
    return true;
  } catch (error) {
    if (error instanceof SmtpRejection) return false;
    throw error;
  } finally {
    clearTimeout(timeout);
    socket.destroy();
  }
}
