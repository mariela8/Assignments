function addition() {
            let num1 = Number(document.getElementById("num1").value);
            let num2 = Number(document.getElementById("num2").value);

            let sum = num1 + num2;

            document.getElementById("result").innerHTML = sum;
        }

        function subtraction() {
            let num1 = Number(document.getElementById("num1").value);
            let num2 = Number(document.getElementById("num2").value);

            let difference = num1 - num2;

            document.getElementById("result").innerHTML = difference;
        }

        function multiplication() {
            let num1 = Number(document.getElementById("num1").value);
            let num2 = Number(document.getElementById("num2").value);

            let product = num1 * num2;

            document.getElementById("result").innerHTML = product;
        }

        function division() {
            let num1 = Number(document.getElementById("num1").value);
            let num2 = Number(document.getElementById("num2").value);

            if (num2 == 0) {
                document.getElementById("result").innerHTML = "Cannot divide by zero";
            } else {
                let quotient = num1 / num2;
                document.getElementById("result").innerHTML = quotient;
            }
        }