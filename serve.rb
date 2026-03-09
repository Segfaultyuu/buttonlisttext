require 'webrick'
dir = File.expand_path('..', __FILE__)
server = WEBrick::HTTPServer.new(Port: 4321, DocumentRoot: dir, AccessLog: [], Logger: WEBrick::Log.new('/dev/null'))
trap('INT') { server.shutdown }
server.start
