import { yen, yohac } from '@/content/yohac';
import { JapaneseText } from './JapaneseText';
import s from './CourseComparison.module.css';

const plans = [
  { sessions: 8, priceIndex: 2, title: '8回券', advice: '定期的に通い、運動を習慣にしたい方' },
  { sessions: 1, priceIndex: 0, title: '都度払い', advice: '予定に合わせて、1回ずつ通いたい方' },
  { sessions: 4, priceIndex: 1, title: '4回券', advice: 'まずは数回続けて、自分のペースをつかみたい方' },
] as const;

export function CourseComparison() {
  return <div className={s.comparison}>
    {yohac.courses.map(course => (
      <section key={course.minutes} className={s.course} aria-labelledby={`course-${course.minutes}`}>
        <header className={s.heading}>
          <h3 id={`course-${course.minutes}`}>{course.minutes}分コース</h3>
          <p><JapaneseText>{course.lead}</JapaneseText></p>
        </header>
        <p className={s.description}><JapaneseText>{course.description}</JapaneseText></p>
        <ul className={s.plans}>
          {plans.map(plan => {
            const total = course.prices[plan.priceIndex];
            const saving = course.prices[0] * plan.sessions - total;
            return <li key={plan.sessions} className={s.plan} data-sessions={plan.sessions}>
              <div className={s.planHeading}>
                <h4>{plan.title}</h4>
                {plan.sessions === 8 && <span className={s.recommended}>おすすめ</span>}
              </div>
              <p className={s.sessionInfo}>{plan.sessions}回分・{course.minutes}分／回</p>
              <p className={s.unitPrice}><strong>{yen(total / plan.sessions)}</strong><span> / 1回</span></p>
              <dl className={s.terms}>
                <div><dt>総額</dt><dd>{yen(total)}</dd></div>
                <div><dt>有効期限</dt><dd>{plan.sessions === 1 ? '対象外' : `${yohac.ticketValidityMonths}ヶ月`}</dd></div>
              </dl>
              <p className={s.savings}>{saving > 0 ? <>同じ回数の都度払いより<br className={s.savingsBreak}/><strong>{yen(saving)}お得</strong></> : '比較の基準額'}</p>
              <p className={s.advice}><JapaneseText>{plan.advice}</JapaneseText></p>
            </li>;
          })}
        </ul>
      </section>
    ))}
  </div>;
}
