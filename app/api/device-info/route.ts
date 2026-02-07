import { NextResponse } from "next/server";
import os from "os";

export async function GET() {
    try {
        const interfaces = os.networkInterfaces();
        let macAddress = "Not found";

        // Most users will be on Wi-Fi or Ethernet
        // We look for the first non-internal interface with a MAC
        for (const name of Object.keys(interfaces)) {
            const networkInterface = interfaces[name];
            if (networkInterface) {
                for (const entry of networkInterface) {
                    if (!entry.internal && entry.mac && entry.mac !== "00:00:00:00:00:00") {
                        macAddress = entry.mac.toUpperCase().replace(/-/g, ":");
                        break;
                    }
                }
            }
            if (macAddress !== "Not found") break;
        }

        return NextResponse.json({ macAddress });
    } catch (error) {
        console.error("Failed to fetch MAC address:", error);
        return NextResponse.json({ error: "Failed to fetch MAC address" }, { status: 500 });
    }
}
