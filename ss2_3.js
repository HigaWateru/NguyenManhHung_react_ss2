const typeConsole = log => {
    if (log === 'error') return console.error(`Đây là type: ${log}`)
    else if (log === 'warn') return console.warn(`Đây là type: ${log}`)
    else if (log === 'info') return console.info(`Đây là type: ${log}`)
    else return console.log(`Đây là type: ${log}`)
}
console.log(typeConsole(""))