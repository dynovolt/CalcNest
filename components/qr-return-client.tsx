"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Button } from "@/components/ui/button";

export function QrReturnClient() {
  const [qr, setQr] = useState("");
  const payload = "calcloop:return:rent-active-1:MS-Ramaiah-University";

  useEffect(() => {
    QRCode.toDataURL(payload, { margin: 2, width: 280 }).then(setQr);
  }, []);

  return (
    <div className="glass grid gap-6 rounded-lg p-6 md:grid-cols-[320px_1fr]">
      <div className="grid place-items-center rounded-lg bg-white p-5">
        {qr ? <img src={qr} alt="QR return code" className="h-64 w-64" /> : <div className="h-64 w-64 animate-pulse rounded-md bg-slate-100" />}
      </div>
      <div>
        <h2 className="text-2xl font-black">Return QR</h2>
        <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">Show this QR at the MS Ramaiah University library desk. Admin scans it to close the rental, release the inventory item, and trigger refund-ready payment status.</p>
        <Button className="mt-5" onClick={() => navigator.clipboard.writeText(payload)}>Copy secure QR payload</Button>
      </div>
    </div>
  );
}
