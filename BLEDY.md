# Błędy w kodzie startowym

Każdy błąd, który znajdziesz, opisz tu jako osobny punkt w formacie Conventional Comments (CONVENTIONS §7): gdzie jest (plik i linia w kodzie startowym), co jest nie tak i dlaczego. Pod spodem podaj commit z poprawką albo napisz, dlaczego jej nie robisz. Możesz pisać po polsku albo po angielsku.

Przykład:

```
issue (blocking): `src/app/przyklad/page.tsx:12` The list drops its last item because the loop stops one step early.

Poprawka: fix(przyklad): include the last item
```

## Znalezione błędy

### Domyślna rola

issue (blocking): `src/lib/session/role.ts:18`. `getRole` zwraca `'observer'` kiedy nie wybrano roli, wymóg z README to `'guest'`.

Poprawka: `fix(session): default role to guest`

### Zapis roli bez sprawdzenia

issue (blocking): `src/lib/session/actions.ts:8`. `setRole` zapisuje do ciasteczka każdą wartość z formularza, bez sprawdzenia przez `roleSchema`.

Poprawka: `fix(session): validate role before saving`

### Nieznana rzadkość w adresie

issue (blocking): `src/app/kolekcja/search-params.ts:4`. `rzadkosc` używa `parseAsString`, więc `?rzadkosc=xyz` trafia do API i strona kończy się błędem 422. Powinno być `parseAsStringLiteral(RARITIES)`.

Poprawka: `fix(kolekcja): accept only known rarity values`

### Filtr nie odświeża listy

issue (blocking): `src/app/kolekcja/RarityFilter.tsx:11`. `useQueryStates` bez `{ shallow: false }` zmienia tylko adres w przeglądarce, serwer nie pobiera nowych danych i lista zmienia się dopiero po odświeżeniu strony.

Poprawka: `fix(kolekcja): refresh list when filter changes`

### Tablica w parametrach zapytania

issue (blocking): `src/lib/api.ts:23`. `params.set(key, String(value))` zamienia tablicę na jeden parametr `weather=sunny,rainy`, a API.md wymaga powtórzonego klucza `weather=sunny&weather=rainy`. Filtr z kilkoma pogodami kończy się błędem 422.

Poprawka: `fix(api): send array params as repeated keys`

### Przyciski zmieniają rozmiar

issue (non-blocking): `src/components/ui/button.tsx:11`. Wariant `primary` nie ma ramki, a `outline` ma `border-2`, więc przy przełączaniu filtra przycisk robi się szerszy i przesuwa sąsiednie.

Poprawka: `fix(ui): keep button size when variant changes`

### Nagłówek na 360 px

issue (blocking): `src/components/Header.tsx:12`. Logo, nawigacja i przełącznik ról są w jednej linii bez `flex-wrap`, więc na 360 px nagłówek wychodzi poza ekran.

Poprawka: `fix(header): wrap items on small screens`

### Strona przesuwa się przy pojawieniu paska przewijania

suggestion (non-blocking): `src/app/globals.css`. Gdy lista robi się dłuższa niż ekran, pojawia się pasek przewijania i cała strona z nagłówkiem przesuwa się w bok. Rozwiązanie: `scrollbar-gutter: stable` na `html`.

Poprawka: `fix(layout): reserve space for scrollbar`

### Brak aktywnego linku w nawigacji

suggestion (non-blocking): `src/components/Header.tsx:27`. Linki w nawigacji nie mają `aria-current="page"` ani wyróżnienia, więc nie widać, na której stronie jesteśmy.

Poprawka: w ramach `feat(header): add link to sightings page` (komponent `NavLink`)

### Przycisk zamykania dialogu bez nazwy

issue (blocking): `src/components/ui/dialog.tsx:30`. Przycisk zamykania ma tylko ikonę z `aria-hidden`, więc czytnik ekranu ogłasza „przycisk” bez nazwy (WCAG 4.1.2). Brakuje ukrytego tekstu „Zamknij”.

Poprawka: `fix(ui): add accessible name to dialog close button`

### Nazwa chmurki czytana dwa razy

issue (non-blocking): `src/components/CloudCard.tsx:18`. `alt={cloud.name}` powtarza nazwę z `<h2>` w tym samym linku, więc czytnik ekranu czyta ją dwa razy. Obrazek jest tu ozdobą, więc `alt=""`, tak jak na stronie chmurki.

Poprawka: `fix(cloud-card): remove duplicate alt text`

### Strona 404 bez tytułu

issue (blocking): `src/app/not-found.tsx`. Strona 404 nie ma własnego tytułu, więc dla `/kolekcja/xyz` karta pokazuje domyślny tytuł z layoutu, jakby strona istniała (WCAG 2.4.2).

Poprawka: `fix: add title to 404 page`

### Ładowanie kolekcji niesłyszalne dla czytnika

suggestion (non-blocking): `src/app/kolekcja/loading.tsx:3-4`. „Ładowanie kolekcji” to zwykły ukryty tekst bez `role="status"`, więc czytnik ekranu go nie ogłosi. `aria-busy` na elemencie, który za chwilę znika, nic nie daje.

Poprawka: `fix(kolekcja): announce loading to screen readers`

### Obrazki pierwszych kart ładują się leniwie

suggestion (non-blocking): `src/components/CloudCard.tsx:16`. Next ostrzega, że obrazek pierwszej karty to LCP, a `next/image` ładuje go leniwie. Teraz pierwsze 4 karty ładują obrazki od razu, a reszta leniwie.

Poprawka: `perf(kolekcja): load first card images eagerly`

### Szkielet listy na stronie chmurki

suggestion (non-blocking): `src/app/kolekcja/loading.tsx`. `kolekcja/[id]/` nie ma własnego `loading.tsx`, więc przy wejściu na chmurkę pokazuje się szkielet siatki kart z listy, zupełnie inny niż strona chmurki. Dodany osobny szkielet w kształcie strony chmurki.

Poprawka: `fix(kolekcja): add loading skeleton for cloud page`

### Brak ładowania przy zmianie filtra

issue (non-blocking): `src/app/kolekcja/RarityFilter.tsx:11`. Po zmianie filtra lista zmienia się dopiero po około 1,5 s, a w tym czasie nic nie wskazuje, że trwa ładowanie. `useTransition` przekazane do nuqs daje `isPending`, a komunikat w `<output>` pod przyciskami pokazuje ładowanie i jest ogłaszany przez czytnik ekranu.

Poprawka: `fix(kolekcja): show loading state when filter changes`
