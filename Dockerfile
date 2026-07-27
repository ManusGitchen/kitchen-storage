# Schritt 1: Build-Stage
# Debian-Basis (glibc) statt Alpine, damit better-sqlite3 ein fertiges
# Prebuild nutzen kann. Node 20 = ABI 115, dafuer liefert better-sqlite3 9.6
# Binaries aus; unter Node 22 muesste aus Quellen kompiliert werden.
FROM node:20-bookworm-slim AS build-stage

WORKDIR /app

# Abhaengigkeiten reproduzierbar aus dem Lockfile installieren
COPY package.json package-lock.json ./
RUN npm ci

# Quellen kopieren und Nuxt fuer Produktion bauen
COPY . .
RUN npm run build

# Schritt 2: Produktions-Stage
FROM node:20-bookworm-slim AS production-stage

WORKDIR /app

ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=3000

# Nitro buendelt better-sqlite3 nicht mit (natives Modul), deshalb wird es
# aus der Build-Stage uebernommen - gleiche Basis, gleiche Architektur,
# exakt die Version aus dem Lockfile. bindings/file-uri-to-path sind die
# einzigen Laufzeit-Abhaengigkeiten von better-sqlite3.
COPY --from=build-stage /app/node_modules/better-sqlite3 ./node_modules/better-sqlite3
COPY --from=build-stage /app/node_modules/bindings ./node_modules/bindings
COPY --from=build-stage /app/node_modules/file-uri-to-path ./node_modules/file-uri-to-path

COPY --from=build-stage /app/.output ./.output

EXPOSE 3000

CMD ["node", ".output/server/index.mjs"]
