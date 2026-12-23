# Imagem base com Node.js (versão LTS leve)
FROM node:20-alpine

# Pasta de trabalho dentro do container
WORKDIR /app

# Copia os arquivos de dependências primeiro (aproveita o cache do Docker)
COPY package*.json ./

# Instala as dependências do projeto
RUN npm install

# Copia o restante do código para dentro do container
COPY . .

# Expõe a porta que o Express usa (pode ajustar se no seu .env for outra)
EXPOSE 3000

# Comando para iniciar o servidor
CMD ["node", "server.js"]