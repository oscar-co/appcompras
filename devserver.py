from livereload import Server

server = Server()
# Vigila tus archivos (añade rutas si las tienes en subcarpetas)
server.watch('index.html')
server.watch('style.css')
server.watch('*.js')
server.watch('**/*.js')
server.watch('**/*.css')

# Sirve la carpeta actual en 8081
server.serve(root='.', host='localhost', port=8081, open_url_delay=1)
