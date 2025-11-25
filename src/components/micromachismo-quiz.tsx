
"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { CheckCircle2, Info, RefreshCw, XCircle } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const quizQuestions = [
  {
    situation: "En una reunión de trabajo, un compañero interrumpe constantemente a una colega mujer mientras expone sus ideas.",
    options: [
      { text: "Es solo un debate apasionado.", isCorrect: false },
      { text: "Es 'manterrupting', una forma de micromachismo.", isCorrect: true },
    ],
    explanation: "El 'manterrupting' invalida la voz de la mujer, socavando su autoridad y confianza profesional. Este comportamiento refuerza la idea de que las opiniones masculinas son más importantes."
  },
  {
    situation: "Un hombre le dice a una mujer 'No pareces ingeniera'.",
    options: [
      { text: "Es un comentario inofensivo sobre estereotipos.", isCorrect: false },
      { text: "Cuestiona su competencia basándose en su género.", isCorrect: true },
    ],
    explanation: "Este comentario perpetúa estereotipos de género sobre las profesiones, sugiriendo que las mujeres no encajan en campos técnicos. Genera la sensación de ser una impostora y de tener que demostrar constantemente su valía."
  },
  {
    situation: "En un restaurante, el camarero le entrega la cuenta directamente al hombre, asumiendo que él pagará.",
    options: [
      { text: "Es una costumbre tradicional sin mayor importancia.", isCorrect: false },
      { text: "Refuerza roles de género anticuados sobre el dinero.", isCorrect: true },
    ],
    explanation: "Asumir que el hombre es el proveedor económico ignora la independencia financiera de la mujer y perpetúa roles de género obsoletos, haciéndola sentir invisible en la transacción."
  },
];

type AnswerState = {
    selectedOption: number | null;
    isCorrect: boolean | null;
}

export function MicromachismoQuiz() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<AnswerState[]>(Array(quizQuestions.length).fill({ selectedOption: null, isCorrect: null }));
  const [quizFinished, setQuizFinished] = useState(false);
  const [radioValue, setRadioValue] = useState<string | undefined>(undefined);

  const handleOptionSelect = (optionIndex: number) => {
    if (answers[currentQuestionIndex].selectedOption !== null) return;
    
    setRadioValue(optionIndex.toString());

    const isCorrect = quizQuestions[currentQuestionIndex].options[optionIndex].isCorrect;
    if (isCorrect) {
      setScore(score + 1);
    }
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = { selectedOption: optionIndex, isCorrect };
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    setRadioValue(undefined);
    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setAnswers(Array(quizQuestions.length).fill({ selectedOption: null, isCorrect: null }));
    setQuizFinished(false);
    setRadioValue(undefined);
  };

  const progressValue = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
  const currentQuestion = quizQuestions[currentQuestionIndex];
  const currentAnswer = answers[currentQuestionIndex];

  if (quizFinished) {
    return (
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Resultados del Test</CardTitle>
          <CardDescription>
            Has completado el test de micromachismos.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center">
            <p className="text-lg text-muted-foreground">Tu puntuación es:</p>
            <p className="text-6xl font-bold text-primary my-4">{score} / {quizQuestions.length}</p>
            <p className="text-muted-foreground">Gracias por tomarte el tiempo de aprender y reflexionar.</p>
        </CardContent>
        <CardFooter>
          <Button onClick={resetQuiz} className="w-full">
            <RefreshCw className="mr-2 h-4 w-4" />
            Volver a empezar
          </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <Progress value={progressValue} className="mb-4"/>
        <CardTitle className="font-headline text-2xl">Situación {currentQuestionIndex + 1}</CardTitle>
        <CardDescription className="text-lg">{currentQuestion.situation}</CardDescription>
      </CardHeader>
      <CardContent>
        <RadioGroup
          onValueChange={(value) => handleOptionSelect(parseInt(value))}
          value={radioValue}
          disabled={currentAnswer.selectedOption !== null}
          className="space-y-4"
        >
          {currentQuestion.options.map((option, index) => (
            <div key={index} className="flex items-center space-x-2">
              <RadioGroupItem value={index.toString()} id={`option-${index}`} />
              <Label htmlFor={`option-${index}`} className="flex-1 text-base">{option.text}</Label>
            </div>
          ))}
        </RadioGroup>

        {currentAnswer.isCorrect !== null && (
          <Alert variant={currentAnswer.isCorrect ? "default" : "destructive"} className="mt-6 animate-in fade-in">
             {currentAnswer.isCorrect ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
            <AlertTitle className="font-bold">
              {currentAnswer.isCorrect ? "¡Correcto!" : "Análisis de la situación"}
            </AlertTitle>
            <AlertDescription>{currentQuestion.explanation}</AlertDescription>
          </Alert>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handleNext} disabled={currentAnswer.selectedOption === null} className="w-full">
          {currentQuestionIndex === quizQuestions.length - 1 ? "Finalizar Test" : "Siguiente"}
        </Button>
      </CardFooter>
    </Card>
  );
}

