#!/usr/bin/env python3
import http.server
import socketserver

PORT = 4321
DIRECTORY = '/Users/user/Downloads/Claude project component'

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)
    def log_message(self, *a):
        pass

with socketserver.TCPServer(('', PORT), Handler) as httpd:
    httpd.serve_forever()
