# ---------- common base ----------
FROM node:22-alpine AS base
WORKDIR /app

# Copy package metadata and install (inside context ./app/preview)
COPY package*.json ./
# install dev deps so build works
RUN npm install --production=false

# Copy the entire preview app (this includes next config, postcss, tailwind, public if they are in app/preview/)
COPY . .

# ---------- development stage ----------
FROM base AS development
ENV NODE_ENV=development
ENV NEXT_PORT=3000
EXPOSE 3000
CMD ["npm", "run", "dev"]

# ---------- build stage ----------
FROM base AS build
ENV NODE_ENV=production
# Build the Next app (this will generate .next using config files present in /app)
RUN npm run build

# ---------- production stage ----------
FROM node:22-alpine AS production
WORKDIR /app
ENV NODE_ENV=production

# Copy build output + runtime deps from build stage
COPY --from=build /app/.next ./.next
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package*.json ./

# Copy runtime assets/configs (these came from the context via COPY . . in base)
COPY --from=build /app/next.config.ts ./next.config.ts
COPY --from=build /app/postcss.config.mjs ./postcss.config.mjs
COPY --from=build /app/tailwind.config.cjs ./tailwind.config.cjs

ENV NEXT_PORT=3000
EXPOSE 3000
CMD ["npm", "run", "start"]
