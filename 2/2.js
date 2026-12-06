readFile(2, 1, function (input)
{



    const MAP = "roygbvroygbv";
    function findDistance(start, end)
    {
        if (start === end)
        {
            return 6;
        }
        const path = MAP.substr(MAP.indexOf(start));
        return Math.abs(path.indexOf(end));
    }

    function stepsMap(input)
    {

        const actualSteps = [];
        const waypoints = (input).split("");
        const stepCounts = waypoints.reduce((a, c) => { a[c] = (a[c] || 0) + 1; return a; }, {});

        console.log(stepCounts);

        let currentStep = "r";
        for (let step in waypoints)
        {
            //evaluate steps
            const availableSteps = Object.keys(stepCounts).filter(step => stepCounts[step] > 0);

            //get longest distance step
            const longestStepObj = availableSteps
                .map(s => ({ step: s, distance: findDistance(currentStep, s) }))
                .sort((a, b) => b.distance - a.distance)[0];

            if(!longestStepObj)
            {
                break;
            }
            actualSteps.push(longestStepObj);
            stepCounts[longestStepObj.step]--;
            console.log(longestStepObj.step);
            currentStep = longestStepObj.step;

        }

        return actualSteps;
    }

    function getTotalDistance(map)
    {
        return map.map(x => x.distance).reduce((a, b) => a + b, 0);
    }

    // console.log(stepsMap(input));
    console.log(getTotalDistance(stepsMap(input)));






},);