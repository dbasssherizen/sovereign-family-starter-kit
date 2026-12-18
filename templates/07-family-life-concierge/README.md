# Template 07 · Family Life Concierge (Zero-Egress Calm Everyday Helper)

A calm, offline-first daily life helper built for busy parents, caregivers, and grandparents — with **zero ads, zero accounts, zero cloud uploads, and zero Python package installations required**.

## What It Helps With (One Quiet Door at a Time)
1. **Quiet a Busy Parent Group Chat**: Paste any noisy school or neighborhood group thread **or upload a WhatsApp "Export Chat" (`.txt` or `.zip`, Without Media)** to quietly set aside thank-yous and emojis, hide phone numbers, and extract only real dates, dismissals, playdates, and 1-tap `.ics` calendar holds.
2. **Beat the 9:00 AM Camp & Activity Rush**: Customize `sample_activities.json` for your town, keep a private **4-Pillar Quick-Copy Registration Packet** ready for 8:59 AM, and generate 1-tap **8:45 AM `.ics` reminder alarms**.
3. **Draft a Warm Playdate or Carpool Note**: Generate three gentle lengths (Short Text, Group Chat, Warm Email) plus a calendar hold — never sending anything automatically.
4. **Printable Babysitter Handoff Card & Offline Anti-Scam Check**: Save a clean 1-page printable sitter card privately on your own machine, and double-check suspicious delivery or highway-toll texts without sending them to the cloud.

## 60-Second Local Setup (macOS, Linux, or Windows)

Requires only Python 3 (built into macOS/Linux and free on Windows) — **no `pip install` needed**:

```bash
cd templates/07-family-life-concierge
python3 server.py
```

Then open **http://127.0.0.1:5080** in your browser. All saved watches, registration packets, and sitter cards stay in a single local `.local_family_concierge.sqlite` file on your own computer.

## Customizing for Your Neighborhood
Edit `sample_activities.json` with your local library labs, park district swim lessons, community sports, and school-off day camps.

## License
MIT License — free to use, adapt, print, and share with every parent pod, school community, and grandparent you love.
