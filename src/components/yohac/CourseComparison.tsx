import { yen, yohac } from '@/content/yohac';
import { JapaneseText } from './JapaneseText';
import s from './CourseComparison.module.css';
import landing from './YohacLanding.module.css';

const plans = [
  { sessions: 1, title: '都度払い' },
  { sessions: 4, title: '4回券' },
  { sessions: 8, title: '8回券' },
] as const;

export function CourseComparison() {
  return <div className={s.comparison}>
    {yohac.courses.map(course => (
      <section key={course.minutes} className={`${landing.card} ${s.course}`} aria-labelledby={`course-${course.minutes}`}>
        <h3 className={landing.cardHeading} id={`course-${course.minutes}`}>
          <small><JapaneseText>{course.lead}</JapaneseText></small>{course.minutes}分コース
        </h3>
        <div className={s.courseBody}>
          <dl className={s.plans}>
            {plans.map((plan, index) => {
              const total = course.prices[index];
              const recommended = plan.sessions === 8;
              const saving = course.prices[0] * plan.sessions - total;
              return <div key={plan.sessions} className={s.plan} data-sessions={plan.sessions}>
                <dt>
                  <span className={s.planLabel}>
                    {plan.title}
                    {recommended && <span className={s.recommended}>おすすめ</span>}
                  </span>
                  {recommended && saving > 0 && <small className={s.savings}>都度払いより{yen(saving)}お得</small>}
                </dt>
                <dd>
                  <strong>{yen(total)}</strong>
                  {plan.sessions > 1 && <small>1回あたり{yen(total / plan.sessions)}</small>}
                </dd>
              </div>;
            })}
          </dl>
          <p className={s.description}><JapaneseText>{course.description}</JapaneseText></p>
        </div>
      </section>
    ))}
  </div>;
}
