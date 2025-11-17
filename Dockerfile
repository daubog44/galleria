# Usa un'immagine Nginx leggera come base
FROM nginx:alpine

# Copia i file del sito web nella directory di default di Nginx
COPY . /usr/share/nginx/html

# Espone la porta 80
EXPOSE 80

# Nginx viene avviato automaticamente quando il container si avvia
CMD ["nginx", "-g", "daemon off;"]
