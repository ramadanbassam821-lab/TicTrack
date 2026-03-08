import { NextResponse } from 'next/server';
import { exec } from 'child_process';
import util from 'util';

const execPromise = util.promisify(exec);

export async function GET() {
    try {
        // Use Promise.all to run both commands in parallel
        // getmac /fo csv /nh returns: "MAC Address","Transport Name"
        // hostname returns the computer name
        const [macOutput, hostOutput] = await Promise.all([
            execPromise('getmac /fo csv /nh'),
            execPromise('hostname')
        ]);

        // Parse MAC Address
        // getmac output lines look like: "00-15-5D-00-04-09","\Device\Tcpip_{...}"
        // We want the first valid MAC address that is not disabled
        let macAddress = "";
        const macLines = macOutput.stdout.trim().split('\r\n');
        for (const line of macLines) {
            if (!line) continue;
            const parts = line.split(',');
            if (parts.length >= 1) {
                let mac = parts[0].replace(/"/g, ''); // Remove quotes
                // Check if it's a valid MAC (sometimes it returns "N/A" for disconnected media)
                if (mac.length === 17 && mac !== "N/A") {
                    macAddress = mac.replace(/-/g, ':');
                    break; // Take the first valid one
                }
            }
        }

        const hostName = hostOutput.stdout.trim();

        return NextResponse.json({
            hostName,
            macAddress
        });

    } catch (error) {
        console.error('Error fetching device info:', error);
        // Even if one fails, try to return what we have or empty strings
        return NextResponse.json(
            { hostName: process.env.COMPUTERNAME || "", macAddress: "" }
        );
    }
}
