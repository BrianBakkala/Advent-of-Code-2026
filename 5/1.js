readFile(5, 1, function (input)
{

    //define button functions
    const functions = {};
    for (let button of input)
    {
        console.log(button);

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

    let possibleButtonPushes = [null, ...input];
    let sequences = [];

    //get all permutations of sequences of button pushes (up to 3)
    for (button1 of possibleButtonPushes)
    {
        for (button2 of possibleButtonPushes)
        {
            for (button3 of possibleButtonPushes)
            {
                const sequence = [button1, button2, button3].filter(b => b != null);
                sequences.push(sequence);
            }
        }
    }

    ///perform button pushes
    let results = {};
    for (const sequence of sequences.unique(true))
    {
        let result = 0;
        for (const buttonPush of sequence)
        {
            const prevResult = result;
            result = buttonPush ? functions[buttonPush].func(result) : result;
        }
        if (isNaN(result)) continue;

        results[result] = results[result] || [];
        results[result].push(sequence);
    }


    console.log(results);
    console.log(Object.keys(results)
        .reduce((a, b) => parseInt(a) + parseInt(b), 0)
    );




}, " ");