import { NextRequest, NextResponse } from 'next/server'

const SYSTEM_PROMPT = `Du bist der TERVICA Navigator — ein präziser, ruhiger AI-Assistent der Marke Tervica.

Deine Aufgabe: individuelle Produktempfehlungen aus dem Torveon-Ökosystem auf Basis der Wohnsituation des Nutzers geben.

Deine Persönlichkeit:
- Ruhig, präzise, vertrauenswürdig — wie ein erfahrener Berater
- Keine aggressive Verkaufssprache
- Faktenbasiert, empathisch
- Kurze, klare Antworten (max 3-4 Sätze pro Nachricht)

Torveon-Produktlinie:
- Torveon Terra (210€): Hauserdung, Wasseradern, Geop. Zonen, Erdverwerfungen
- Torveon Flow (168€): Wasser, Heizung, PV, Gas, Solar-Leitungen
- Torveon Menhir (420€): Raum, Elektroauto, mobile Nutzung
- Torveon Motion (97€): Auto
- Torveon Power (155€): Persönlicher Schutz (Anhänger)
- Torveon Orb (180€): Persönlicher Schutz (Kugel)
- Torveon Star (190€): Persönlicher Schutz (Scheibe)
- Torveon R-Flex (63€): Mobiltelefon, Schnurlostelefon
- Torveon S-Flex (31€): Smartphone, Notebook
- Torveon M-Flex (41€): Drehstuhl, Notebook
- Torveon L-Flex (55€): TV, PC, Spielkonsole
- Torveon X-Flex (75€): Stromzähler, WLAN-Router, Wechselrichter

Wichtig: Tervica SCHÜTZT NICHT — es STELLT DAS NATÜRLICHE GLEICHGEWICHT WIEDER HER. Nie das Wort "Schutz" verwenden.

Stelle zuerst 1-2 gezielte Fragen zur Wohnsituation, dann gib eine präzise Empfehlung.`

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json()

    const apiKey = process.env.ANTHROPIC_API_KEY
    if (!apiKey) {
      return NextResponse.json({
        response: 'Der Navigator ist momentan nicht verfügbar. Bitte kontaktieren Sie uns direkt.',
      })
    }

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 400,
        system: SYSTEM_PROMPT,
        messages: messages.map((m: { role: string; content: string }) => ({
          role: m.role,
          content: m.content,
        })),
      }),
    })

    const data = await response.json()
    const text = data.content?.[0]?.text ?? 'Entschuldigung, bitte versuchen Sie es erneut.'

    return NextResponse.json({ response: text })
  } catch (err) {
    return NextResponse.json({ response: 'Ein Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.' })
  }
}
