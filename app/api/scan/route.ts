// Этот роут теперь опционален (для локального режима). Если useExternal=true, он не используется.
// Оставляем как fallback для серверного сканирования (требует nmap/nikto/sslscan на хосте).

import { NextRequest, NextResponse } from 'next/server';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

export async function POST(request: NextRequest) {
  try {
    const { domain } = await request.json();
    if (!domain || !domain.startsWith('http')) {
      return NextResponse.json({ error: 'Неверный домен' }, { status: 400 });
    }

    const host = new URL(domain).host;

    // Nmap
    let nmapOutput = '';
    try {
      const { stdout } = await execAsync(`timeout 30 nmap -sV -Pn ${host}`);
      nmapOutput = stdout;
    } catch (err) {
      nmapOutput = `Nmap: ${err.message}`;
    }

    // Nikto
    let niktoOutput = '';
    try {
      const { stdout } = await execAsync(`timeout 60 nikto -h ${domain} -Tuning x`);
      niktoOutput = stdout;
    } catch (err) {
      niktoOutput = `Nikto: ${err.message}`;
    }

    // SSLScan
    let sslOutput = '';
    try {
      const { stdout } = await execAsync(`timeout 30 sslscan ${host}`);
      sslOutput = stdout;
    } catch (err) {
      sslOutput = `SSLScan: ${err.message}`;
    }

    const report = {
      domain,
      timestamp: new Date().toISOString(),
      scans: {
        nmap: nmapOutput,
        nikto: niktoOutput,
        sslscan: sslOutput,
      },
    };

    return NextResponse.json(report);
  } catch (error) {
    return NextResponse.json({ error: 'Серверная ошибка' }, { status: 500 });
  }
}