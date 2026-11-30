"use client";

import { useEffect, useState } from "react";

export default function ProductInquiryStatus({ message }: { message: string }) {
  const [sent, setSent] = useState(false);
  useEffect(() => {
    setSent(new URLSearchParams(window.location.search).get("inquiry") === "sent");
  }, []);
  return sent ? <p className="product-inquiry-success" role="status">{message}</p> : null;
}
