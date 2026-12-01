import Link from 'next/link';
import mainStyles from '@/app/main.module.css';
import MonthsAndDays from '@/components/math/class-four/english/monthsAndDays/MonthsAndDays';

// z polskiego na angielski mix
const WordsPage = () => {
    return (
        <div className={mainStyles.pageContainer}>
            <Link className={mainStyles.linkButton} href={'/'}>{'Strona główna'}</Link>
            <MonthsAndDays />
        </div>
    )
}

export default WordsPage;
