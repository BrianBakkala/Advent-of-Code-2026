readFile(4, 1, function (lines)
{

    function chunkString(str, length)
    {
        function transposeChunks(array, length)
        {
            array = array.map(chunk => chunk.split(""));
            return array[0].map(
                (_, colIndex) =>
                    array.map(row => row[colIndex])
                        .join("")
            );
        }

        const rawChunks = str.match(new RegExp('.{1,' + length + '}', 'g'));
        return transposeChunks(rawChunks, length);
    }

    function getMaxRunLength(chunks)
    {
        chunks = chunks.map(run => run.replaceAll("?", ""))
            .filter(run => run)
            .map(run => new Set(run.split("")).size);

        if (chunks.length === 0) return 1;
        return Math.max(...chunks);

    }



    let total = 0;
    for (let barcode of [lines.join("")])
    {
        let n = 1;
        let shortest = 0;
        while (n <= barcode.length && shortest !== 1)
        {
            const chunks = chunkString(barcode, n);
            // console.log(`Barcode: ${barcode}, n: ${n}`);

            shortest = getMaxRunLength(chunks);
            // console.log(`Barcode: ${barcode}, n: ${n}`, shortest);

            if (shortest === 1)
            {
                // console.log(`Barcode: ${barcode}, n: ${n}`);
                total += n;
            }
            n++;
        }
    }

    console.log(total);


},);