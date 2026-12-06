readFile(5, 1, function (input)
{


    //define button functions
    const functions = {};
    for (let button of input)
    {
        functions[button] = { buttonText: button };

        //normal button
        const normalButtonRegex = /\[([0-9]+)\]/;
        if (normalButtonRegex.test(button))
        {
            functions[button].type = "normal";
            const number = button.match(normalButtonRegex)[1];
            functions[button].func = function (input)
            {
                if (input == 0) return Number(this);

                return parseInt((input + "") + this);
            }.bind(parseInt(number));
        }

        //multiply button
        const multiplyButtonRegex = /\[\*([0-9]+)\]/;
        if (multiplyButtonRegex.test(button))
        {
            functions[button].type = "multiply";
            const number = button.match(multiplyButtonRegex)[1];
            functions[button].func = function (input)
            {
                return parseInt(input) * this;
            }.bind(parseInt(number));
        }

        //divide button
        const divideButtonRegex = /\[\/([0-9]+)\]/;
        if (divideButtonRegex.test(button))
        {
            functions[button].type = "divide";
            const number = button.match(divideButtonRegex)[1];
            functions[button].func = function (input)
            {
                return Math.floor(parseInt(input) / this);
            }.bind(parseInt(number));
        }


        //replace button
        const replaceButtonRegex = /\[([0-9]+)->([0-9]+)\]/;
        if (replaceButtonRegex.test(button))
        {
            functions[button].type = "replace";
            const match = button.match(replaceButtonRegex);
            const from = match[1];
            const to = match[2];

            functions[button].func = function (input)
            {
                return parseInt(
                    (input + "")
                        .replaceAll(this.from, this.to)
                );
            }.bind({ from, to });
        }



        //octal button
        const octalButtonRegex = /\[oct\]/;
        if (octalButtonRegex.test(button))
        {
            functions[button].type = "octal";

            functions[button].func = function (input)
            {
                return parseInt(Number(input).toString(8));
            };
        }


        //backspace button
        const backspaceButtonRegex = /\[bksp\]/;
        if (backspaceButtonRegex.test(button))
        {
            functions[button].type = "backspace";

            functions[button].func = function (input)
            {
                return parseInt((input + "").slice(0, -1));
            };
        }
    }

    let sequences = [];
    let result = [[]];


    //generator function to generate all possible sequences of button pushes
    function* generateSequences(input, maxLength, current = [])
    {
        if (current.length > 0)
        {
            yield [...current];
        }

        if (current.length === maxLength) return;

        for (const button of input)
        {
            const prev = current.at(-1) ?? 0;
            const newResult = functions[button].func(prev);

            // NaN, invalid from now on
            if (isNaN(newResult)) continue;

            // skip this button; try next button
            if (String(newResult).length > digitThreshold) continue;

            // skip this branch if the result already exists, we got there another way
            if (results.includes(newResult)) continue;


            results.push(newResult);
            current.push(newResult);

            yield* generateSequences(input, maxLength, current);

            current.pop();
        }
    }

    let maxButtonPushes = 1000000;
    let digitThreshold = 4;
    let results = [0];


    //perform button pushes
    for (const sequence of generateSequences(input, maxButtonPushes));

    // console.log(results);
    console.log(results.reduce((a, b) => a + b, 0));


}, " ");