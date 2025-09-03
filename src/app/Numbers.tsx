import { ModeToggle } from "@/components/ModeToggle";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Divide, Equal, Minus, Plus, Undo } from "lucide-react";
import { useState, type ChangeEvent } from "react";

type CalculatorOperation = "+" | "-" | "*" | "/" | null;
function Numbers() {
  const [display, setDisplay] = useState<string>("0");
  const [operation, setOperation] = useState<CalculatorOperation>(null);
  const [previousValue, setPreviousValue] = useState<string>("");
  const [waitingForNewValue, setWaitingForNewValue] = useState<boolean>(false);

  const calculate = (
    firstValue: number,
    secondValue: number,
    operation: CalculatorOperation
  ): number => {
    switch (operation) {
      case "+":
        return firstValue + secondValue;
      case "-":
        return firstValue - secondValue;
      case "*":
        return firstValue * secondValue;
      case "/":
        return firstValue / secondValue;
      default:
        return secondValue;
    }
  };

  function handleNumber(num: string) {
    if (waitingForNewValue === true) {
      setDisplay(num);
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === "0" ? num : display + num);
    }
  }

  function handleOperation(nextOperation: CalculatorOperation) {
    const inputValue = parseFloat(display);

    if (previousValue === "") {
      setPreviousValue(display);
    } else if (operation) {
      const currentValue = parseFloat(previousValue);
      const newValue = calculate(currentValue, inputValue, operation);

      setDisplay(String(newValue));
      setPreviousValue(String(newValue));
    }
    setWaitingForNewValue(true);
    setOperation(nextOperation);
  }

  function handleEquals() {
    const inputValue = parseFloat(display);

    if (previousValue !== "" && operation) {
      const currentValue = parseFloat(previousValue);
      const newValue = calculate(currentValue, inputValue, operation);

      setDisplay(String(newValue));
      setPreviousValue("");
      setOperation(null);
      setWaitingForNewValue(true);
    }
  }

  function handleClear() {
    setDisplay("0");
    setPreviousValue("");
    setOperation(null);
    setWaitingForNewValue(false);
  }

  function handleDecimal() {
    if (waitingForNewValue) {
      setDisplay("0.");
      setWaitingForNewValue(false);
    } else if (display.indexOf(".") === -1) {
      setDisplay(display + ".");
    }
  }

  function handleSignToggle() {
    if (display !== "0") {
      setDisplay(display.charAt(0) === "-" ? display.slice(1) : "-" + display);
    }
  }

  function handlePercentage() {
    const value = parseFloat(display) / 100;
    setDisplay(String(value));
  }

  return (
    <div>
      <ModeToggle />
      <Card className="w-70 mx-auto h-110">
        <CardHeader>
          <CardTitle>{display}</CardTitle>
        </CardHeader>
        <div className="flex justify-end px-4 pt-5">
          <Undo className="cursor-pointer hover:opacity-70" />
        </div>
        <Separator />
        <CardContent className="flex justify-center">
          <div className="grid grid-cols-4 gap-4  justify-center items-center">
            <Button
              className="rounded-full w-10 h-10 flex justify-center items-center"
              onClick={handleClear}
            >
              C
            </Button>
            <Button className="rounded-full w-10 h-10 flex justify-center items-center">
              ( )
            </Button>
            <Button
              className="rounded-full w-10 h-10 flex justify-center items-center"
              onClick={handlePercentage}
            >
              %
            </Button>
            <Button
              className="rounded-full w-10 h-10 flex justify-center items-center"
              onClick={() => handleOperation("/")}
            >
              <Divide />
            </Button>
            <Button
              className="rounded-full w-10 h-10 flex justify-center items-center"
              onClick={() => handleNumber("7")}
            >
              7
            </Button>
            <Button
              className="rounded-full w-10 h-10 flex justify-center items-center"
              onClick={() => handleNumber("8")}
            >
              8
            </Button>
            <Button
              className="rounded-full w-10 h-10 flex justify-center items-center"
              onClick={() => handleNumber("9")}
            >
              9
            </Button>
            <Button
              className=" rounded-full w-10 h-10 flex justify-center items-center"
              onClick={() => handleOperation("*")}
            >
              X
            </Button>
            <Button
              className="rounded-full w-10 h-10 flex justify-center items-center"
              onClick={() => handleNumber("4")}
            >
              4
            </Button>
            <Button
              className="rounded-full w-10 h-10 flex justify-center items-center"
              onClick={() => handleNumber("5")}
            >
              5
            </Button>
            <Button
              className="rounded-full w-10 h-10 flex justify-center items-center"
              onClick={() => handleNumber("6")}
            >
              6
            </Button>
            <Button
              className="rounded-full w-10 h-10 flex justify-center items-center"
              onClick={() => handleOperation("-")}
            >
              <Minus />
            </Button>
            <Button
              className="rounded-full w-10 h-10 flex justify-center items-center"
              onClick={() => handleNumber("1")}
            >
              1
            </Button>
            <Button
              className="rounded-full w-10 h-10 flex justify-center items-center"
              onClick={() => handleNumber("2")}
            >
              2
            </Button>
            <Button
              className="rounded-full w-10 h-10 flex justify-center items-center"
              onClick={() => handleNumber("3")}
            >
              3
            </Button>
            <Button
              className="rounded-full w-10 h-10 flex justify-center items-center"
              onClick={() => handleOperation("+")}
            >
              <Plus />
            </Button>
            <Button
              className="rounded-full w-10 h-10 flex justify-center items-center"
              onClick={handleSignToggle}
            >
              +/-
            </Button>
            <Button
              className="rounded-full w-10 h-10 flex justify-center items-center"
              onClick={() => handleNumber("0")}
            >
              0
            </Button>
            <Button
              className="rounded-full w-10 h-10 flex justify-center items-center"
              onClick={handleDecimal}
            >
              .
            </Button>
            <Button
              className="bg-green-600 text-white rounded-full w-10 h-10 flex justify-center items-center"
              onClick={handleEquals}
            >
              <Equal />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default Numbers;
