'use client';

import { useEffect, useState } from 'react';
import getRandomNumber from '@/lib/getRandomNumber';
import { getStorePoints, setStorePoints } from '@/lib/storePoints';
import mainStyles from '@/app/main.module.css';
import styles from '@/components/words/words.module.css';

const words = [
    { polish: 'poniedziałek', english: 'monday' },
    { polish: 'wtorek', english: 'tuesday' },
    { polish: 'środa', english: 'wednesday' },
    { polish: 'czwartek', english: 'thursday' },
    { polish: 'piątek', english: 'friday' },
    { polish: 'sobota', english: 'saturday' },
    { polish: 'niedziela', english: 'sunday' },

    { polish: 'styczeń', english: 'january' },
    { polish: 'luty', english: 'february' },
    { polish: 'marzec', english: 'march' },
    { polish: 'kwiecień', english: 'april' },
    { polish: 'maj', english: 'may' },
    { polish: 'czerwiec', english: 'june' },
    { polish: 'lipiec', english: 'july' },
    { polish: 'sierpień', english: 'august' },
    { polish: 'wrzesień', english: 'september' },
    { polish: 'październik', english: 'november' },
    { polish: 'listopad', english: 'october' },
    { polish: 'grudzień', english: 'december' },
]

const MonthsAndDays = () => {
    const storageKey = `c4_e_mad`;
    const [currentWordIndex, setCurrentWordIndex] = useState(0);
    const [word, setWord] = useState<{ polish: string, english: string }>();
    const [answers, setAnswers] = useState<{ polish: string, english: string }[]>([]);
    const [points, setPoints] = useState(0);
    const [answerInfo, setAnswerInfo] = useState('');

    const chooseWord = () => {
        const getRandomWordIndex = () => {
            const randomWordIndex = getRandomNumber(0, words.length - 1);

            if (randomWordIndex === currentWordIndex) {
                getRandomWordIndex();
            }

            setCurrentWordIndex(randomWordIndex);

            return randomWordIndex;
        }

        const wordIndex = getRandomWordIndex();

        setWord(words[wordIndex]);

        const answersIndexes = [wordIndex];

        const addRandomIndex = () => {
            if (answersIndexes.length < 4) {
                const randomIndex = getRandomNumber(0, words.length - 1);

                if (answersIndexes.includes(randomIndex)) {
                    addRandomIndex();
                } else {
                    answersIndexes.push(randomIndex);
                    addRandomIndex();
                }
            } else {
                const shuffledIndexes = answersIndexes.sort(() => Math.random() - 0.5);
                const answers = shuffledIndexes.map(i => words[i]);
                setAnswers(answers);
            }
        }

        addRandomIndex();
    }

    useEffect(() => {
        setPoints(getStorePoints(storageKey));
        chooseWord();
    }, []);

    const handleClick = (answer: string) => () => {
        if (word?.polish === answer) {
            const newPoints = points+1;
            setPoints(newPoints);
            setStorePoints(storageKey, newPoints);
            setAnswerInfo('Dobrze');
        } else {
            const newPoints = (points - 1) < 0 ? 0 : (points - 1);
            setPoints(newPoints);
            setStorePoints(storageKey, newPoints);
            setAnswerInfo('Źle');
        }

        chooseWord();
    }

    return (
        <div>
            <div className={mainStyles.pointsContainer}>
                {'Punkty: '}{points}{' - '}{answerInfo}
            </div>
            <div className={styles.word}>
                <span className={styles.wordInner}>
                    {word?.polish}
                </span>
            </div>
            <div className={styles.wordsContainer}>
                {answers.map(w => (
                    <span
                        className={styles.wordSpan}
                        key={w.polish}
                        onClick={handleClick(w.polish)}
                    >
                        {w.english}
                    </span>
                ))}
            </div>
        </div>
    );
}

export default MonthsAndDays;
