const http = require('http');
const server = http.createServer((request, response)=>{
    let {method} =request;
    let {pathname} = new URL(request.url,'http://127.0.0.1');
    console.log(method)
    console.log(pathname)
    response.end('practise');
})
server.listen(9000,()=>{
    const x = 2^31
    console.log(x);
})

