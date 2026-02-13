import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, ArrowRight, RefreshCw } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function Quiz() {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [showResult, setShowResult] = useState(false);
    const [score, setScore] = useState(0);

    const questions = [
        {
            id: 1,
            question: "Which hook is used to handle side effects in React?",
            options: ["useState", "useEffect", "useContext", "useReducer"],
            correct: 1
        },
        {
            id: 2,
            question: "What is the virtual DOM?",
            options: ["A direct copy of the DOM", "A lightweight copy of the DOM", "A browser API", "A database"],
            correct: 1
        },
        {
            id: 3,
            question: "How do you pass data to child components?",
            options: ["State", "Props", "Context", "Ref"],
            correct: 1
        }
    ];

    const handleAnswer = (index) => {
        setSelectedAnswer(index);
        if (index === questions[currentQuestion].correct) {
            setScore(score + 1);
        }
    };

    const handleNext = () => {
        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
            setSelectedAnswer(null);
        } else {
            setShowResult(true);
        }
    };

    const handleRestart = () => {
        setCurrentQuestion(0);
        setSelectedAnswer(null);
        setShowResult(false);
        setScore(0);
    };

    return (
        <div className="min-h-screen pt-24 px-4 md:px-8 pb-12 flex items-center justify-center">
            <Card className="max-w-2xl w-full">
                {!showResult ? (
                    <>
                        <div className="flex justify-between items-center mb-6">
                            <span className="text-gray-400">Question {currentQuestion + 1}/{questions.length}</span>
                            <span className="text-premium-accent font-bold">100 XP</span>
                        </div>

                        <h2 className="text-2xl font-bold mb-8">{questions[currentQuestion].question}</h2>

                        <div className="space-y-4 mb-8">
                            {questions[currentQuestion].options.map((option, index) => (
                                <motion.button
                                    key={index}
                                    whileHover={{ scale: 1.01 }}
                                    whileTap={{ scale: 0.99 }}
                                    onClick={() => handleAnswer(index)}
                                    className={`w-full p-4 rounded-xl text-left border transition-all ${selectedAnswer === index
                                            ? 'bg-premium-accent/20 border-premium-accent text-white'
                                            : 'bg-white/5 border-white/10 hover:bg-white/10 text-gray-300'
                                        }`}
                                >
                                    {option}
                                </motion.button>
                            ))}
                        </div>

                        <div className="flex justify-end">
                            <Button onClick={handleNext} disabled={selectedAnswer === null}>
                                {currentQuestion === questions.length - 1 ? 'Finish Quiz' : 'Next Question'} <ArrowRight className="ml-2" size={18} />
                            </Button>
                        </div>
                    </>
                ) : (
                    <div className="text-center py-8">
                        <div className="w-20 h-20 bg-premium-accent/20 rounded-full flex items-center justify-center mx-auto mb-6 text-premium-accent">
                            <CheckCircle size={40} />
                        </div>
                        <h2 className="text-3xl font-bold mb-2">Quiz Completed!</h2>
                        <p className="text-gray-400 mb-8">You scored {score} out of {questions.length}</p>

                        <div className="flex items-center justify-center gap-4">
                            <Button variant="secondary" onClick={handleRestart}>
                                <RefreshCw className="mr-2" size={18} /> Retry
                            </Button>
                            <Button>
                                Back to Dashboard
                            </Button>
                        </div>
                    </div>
                )}
            </Card>
        </div>
    );
}
