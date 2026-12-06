readFile(2, 1, function (input)
{

    findDistance = (start, end) =>
    {
        if (start === end) return 6;
        return Math.abs("roygbvroygbv".substr("roygbvroygbv".indexOf(start)).indexOf(end));
    };
    let steps = [];

    ("r" + input)
        .split("")
        .forEach((waypoint, waypointIndex) =>
        {

            if (!("r" + input).split("")[parseInt(waypointIndex) + 1]) return;

            const obj = {
                start: ("r" + input).split("")[waypointIndex],
                end: ("r" + input).split("")[parseInt(waypointIndex) + 1],
            };

            obj.distance = findDistance(obj.start, obj.end);
            steps.push(obj);
        }
        );

    const result = steps
        .map(x => x.distance)
        .reduce((a, b) => a + b, 0);

    console.log(result);


},);