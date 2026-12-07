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



//array prototype extensions
[
    {
        name: "rotate", func: function (quarterTurnsClockwise)
        {
            const rotate90 = array =>
            {
                const rowCount = array.length;
                const colCount = Math.max(
                    0,
                    ...array.map(row => Array.isArray(row) ? row.length : 0)
                );

                return Array.from({ length: colCount }, (_, col) =>
                    Array.from({ length: rowCount }, (_, row) =>
                        Array.isArray(array[row])
                            ? array[row][col]
                            : undefined
                    ).reverse()
                );
            };
            let newArray = this;
            for (let i = 0; i < quarterTurnsClockwise; i++)
            {
                newArray = rotate90(newArray);
            }
            return newArray;
        },
    },
    {
        name: "mirror", func: function (method)
        {
            const horizontal = array =>
                array.map(row => [...row].reverse());

            const vertical = array =>
                [...array].reverse().map(row => [...row]);

            return {
                horizontal,
                vertical,
                horizontalVertical: array => horizontal(vertical(array)),
                verticalHorizontal: array => vertical(horizontal(array)),
                none: array => array,
            }[method](this);
        }
    },

    {
        name: "unique", func: function (deep = false)
        {
            if (!deep) return [...new Set(this)];
            return [...new Set(this.map(x => JSON.stringify(x)))].map(x => JSON.parse(x));
        }

    },
    {
        name: "first", func: function () { return this[0]; }
    },
    {
        name: "last", func: function () { return this[this.length - 1]; }
    }
]
    .forEach(({ name, func }) =>
    {
        Object.defineProperty(Array.prototype, name, {
            enumerable: false,
            value: func
        });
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
