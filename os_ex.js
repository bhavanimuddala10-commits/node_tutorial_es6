import os from 'os'

function osex(){
    console.log(`OS Platform: ${os.platform()}`);
    console.log(`OS Type: ${os.type()}`);
    console.log(`OS Release: ${os.release()}`);
    console.log(`CPU Architecture: ${os.arch()}`);
    console.log(`Hostname: ${os.hostname()}`);
    console.log(`total memory: ${os.totalmem}`)
    console.log(`total freememory: ${os.freemem}`)
    console.log(`the cpus length : ${os.cpus.length}`)
    console.log(`homedir ${os.homedir()}`)
    console.log(`tmpdir ${os.tmpdir()}`)
} 

export default osex