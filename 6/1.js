readFile(6, 1, function (input)
{

    let iterations = 0;
    let banned = [];
    let sorted = [];
    let map = {};


    do
    {
        map = {};
        for (const line of input)
        {
            let [start, ends] = line.split("-");
            start = +start;
            ends = ends.split(",").map(Number);
            if (!banned.includes(start))
            {
                map[start] = [...ends.filter(x => !banned.includes(x)), ...(map[start] ?? [])].unique();
            }
            for (const end of ends)
            {
                if (!banned.includes(end) && !banned.includes(start))
                {
                    map[end] = [...(map[end] ?? []), start].unique();
                }
            }

        }

        const outers = Object.entries(map)
            .filter(([key, value]) => value.length < 4)
            .map(([key, value]) => +key);

        sorted = Object.entries(map)
            .sort((a, b) => a[1].length - b[1].length);

        console.log("#","Remaining: " ,sorted.length);


        banned.push(...outers);
        iterations++;
    } while (sorted.length > 1 && iterations < 50);


    console.log(sorted.last()[0]);


});