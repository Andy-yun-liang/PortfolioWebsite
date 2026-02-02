FROM node:22-alpine

WORKDIR /app 

COPY package.json package-lock.json* ./

RUN npm install

COPY . .

RUN npm run build 

RUN npm install -g serve 

EXPOSE 7781 

#we are going to run our application in port 7781
#CMD ["serve","dist","-l","7781"]

# Run Astro SSR output (required when you have routes with prerender = false)
ENV HOST=0.0.0.0
ENV PORT=7781
CMD ["node", "./dist/server/entry.mjs"]