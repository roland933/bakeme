# BakeMe – Fedezd fel a péksüti személyiséged!

A BakeMe egy játékos személyiségteszt, amely megmutatja, melyik péksüti képviseli leginkább a személyiségedet.

Válaszolj 8 szórakoztató kérdésre, ismerd meg a rád jellemző tulajdonságokat, és fedezd fel a saját péksüti személyiségedet!

##  Funkciók

- **Személyiségteszt:** 8 kérdésből álló interaktív kvíz.
- **Péksüti személyiségek:** 8 különböző péksüti karakter.
- **Személyre szabott eredmény:** részletes személyiségleírás és tulajdonságok.
- **Többnyelvű támogatás:** magyar és angol nyelv.
- **Egyedi felhasználói felület:** játékos, péksüti-inspirálta dizájn és animációk.
- **Reszponzív megjelenés:** különböző képernyőméretekhez igazodó felület.

##  Péksüti karakterek

A teszt jelenleg 8 különböző karaktert tartalmaz:

| Péksüti | Jellemző tulajdonságok |
|---|---|
| Croissant | Függetlenség, kifinomultság, spontaneitás |
| Kakaós csiga | Szenvedély, érzelmesség, intenzitás |
| Pogácsa | Társaságkedvelés, megbízhatóság, egyenesség |
| Túrós táska | Empátia, gondoskodás, őszinteség |
| Almás rétes | Nyugalom, bölcsesség, megfontoltság |
| Mákos rétes | Egyediség, függetlenség, mélység |
| Sajtos stangli | Bátorság, magabiztosság, határozottság |
| Lekváros bukta | Optimizmus, játékosság, spontaneitás |

##  Technológiai háttér

- **Framework:** Next.js
- **UI Library:** React
- **Nyelv:** TypeScript
- **Styling:** Tailwind CSS
- **Ikonok:** Lucide React
- **Nemzetköziesítés:** next-intl

##  Projektstruktúra

A projekt a Next.js App Router architektúráját követi, moduláris felépítéssel.

```text
src/
└── app/
    ├── [locale]/
    │   ├── layout.tsx
    │   ├── page.tsx
    │   └── quiz/
    │       └── page.tsx
    ├── landing/
    │   ├── components/
    │   ├── hooks/
    │   └── types/
    ├── quiz/
    │   ├── components/
    │   ├── data/
    │   ├── hooks/
    │   └── types/
    └── ...
```

##  Telepítés és futtatás

### Előfeltételek

- Node.js
- npm

### Repository klónozása

```bash
git clone <repository-url>
cd bakeme
```

### Függőségek telepítése

```bash
npm install
```

### Fejlesztői szerver indítása

```bash
npm run dev
```

Az alkalmazás a következő címen érhető el:

http://localhost:3000

##  Dizájnkoncepció

A BakeMe vizuális világa a pékségek hangulatából és a kedves, játékos süteményillusztrációkból merít inspirációt.

Főbb vizuális elemek:

- Krémfehér és bézs háttérszínek.
- Karamellás és arany-narancs gradientek.
- Kakaóbarna szövegek és kontúrok.
- Egyedi, kawaii stílusú péksüti karakterek.
- Keksz ihlette UI-elemek.
- Finom átmenetek és játékos animációk.

##  Nyelvi támogatás

Az alkalmazás magyar és angol nyelven is használható.

A fordítások külön nyelvi fájlokban találhatók, így a tartalom és a kvíz mindkét nyelven megjeleníthető.

##  Projekt állapota

A BakeMe jelenleg fejlesztés alatt áll.

A projekt folyamatosan bővül új funkciókkal, vizuális fejlesztésekkel és animációkkal.

---

**Készült szeretettel és egy csipetnyi péksüti-varázslattal. **