async function readFile(day, number, callback = () => { }, delimiter, trim = false, showTime = true)
{
    return await fetch(`${day}/${number}.txt`)
        .then(r => r.text())
        .then(r =>
            delimiter
                ? r.split(delimiter)
                : r.indexOf("\r\n") !== -1
                    ? r.split("\r\n")
                    : r.indexOf("\n") !== -1
                        ? r.split("\n")
                        : r
        )
        .then(r =>
            trim
                ? Array.isArray(r)
                    ? r.map(x => x.trim())
                    : r.trim()
                : r
        )
        .then(function (r)
        {
            const start = performance.now();
            callback(r);
            if (showTime)
            {
                const elapsedMs = performance.now() - start;
                console.log(`Elapsed time: ${(elapsedMs / 1000).toFixed(4)} s`);
            }
        });
}

Object.defineProperty(Array.prototype, "unique", {
    enumerable: false,
    value: function (deep = false)
    {
        if (!deep) return [...new Set(this)];
        return [...new Set(this.map(x => JSON.stringify(x)))].map(x => JSON.parse(x));
    }
});
Object.defineProperty(Array.prototype, "first", {
    enumerable: false,
    value: function ()
    {
        return this[0];
    }
});
Object.defineProperty(Array.prototype, "last", {
    enumerable: false,
    value: function ()
    {
        return this[this.length - 1];
    }
});

function printTimeRemaining(startingPointTimestamp, currentPoint, totalPoint, numIntervals = 20)
{

    if (currentPoint % parseInt(totalPoint / numIntervals) !== 0)
    {
        return;
    }
    const currentTimestamp = performance.now();
    const timeItsTaken = (currentTimestamp - startingPointTimestamp);

    if (currentPoint === 0)
    {
        console.log("―");
        return;
    }
    const timePerThing = timeItsTaken / currentPoint;
    const numRemainingThings = (totalPoint - currentPoint);

    const estMillisecondsRemaining = numRemainingThings * timePerThing;
    const secondsFormatted = `${(estMillisecondsRemaining / 1000).toFixed(2)} seconds remaining`;

    const percentage = currentPoint * 100 / totalPoint;
    const percentageFormatted = `${percentage.toFixed(0)}%`;

    console.log(`${percentageFormatted} ${secondsFormatted}`);
}
