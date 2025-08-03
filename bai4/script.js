function checkParity(a) {
    if (typeof a !== 'number' || isNaN(a)) {
        console.log("kp so");
        return;
    }

    if (a % 2 === 0) {
        console.log(`${a} la so chan`);
    } else {
        console.log(`${a} la so le`);
    }
}
