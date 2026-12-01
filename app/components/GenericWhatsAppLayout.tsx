import WhatsAppButton from "./WhatsAppButton";

export default function GenericWhatsAppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <WhatsAppButton />
    </>
  );
}
