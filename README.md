# Fine Dining Coach — Polished UI + Generate Button (React Web Service)

- Adds a **⚡ Generate Picks** button so results appear on demand.
- Dark, premium **gradient theme**, glass cards, brand accents.
- Still client-side only; served by NGINX via Docker.

## Local
npm install
npm run dev

## Build & Docker
npm run build
docker build -t fine-dining-coach .
docker run -it --rm -p 8080:80 fine-dining-coach
