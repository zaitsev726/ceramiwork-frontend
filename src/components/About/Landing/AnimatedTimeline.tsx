import type { FC } from 'react';
import { motion } from 'motion/react';

interface TimelineStep {
  number: number;
  title: string;
  description: string;
}

const steps: TimelineStep[] = [
  {
    number: 1,
    title: 'Выберите проект',
    description: 'Изучите каталог проектов с детальной информацией, планами и прогнозами доходности'
  },
  {
    number: 2,
    title: 'Примите участие',
    description: 'Выберите формат участия: долевой или цельная покупка проекта'
  },
  {
    number: 3,
    title: 'Отслеживайте прогресс',
    description: 'Контролируйте каждый этап через интерактивную дорожную карту с фото и отчетами'
  },
  {
    number: 4,
    title: 'Получите результат',
    description: 'Зарабатывайте 15-25% годовых или получите готовый объект недвижимости'
  }
];

// Варианты анимации для контейнера (stagger эффект)
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1
    }
  }
};

// Варианты анимации для отдельного шага
const stepVariants = {
  hidden: {
    opacity: 0,
    y: 20
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut' as const
    }
  }
};

// Анимация для номера с пульсацией
const numberVariants = {
  hidden: {
    scale: 0,
    opacity: 0
  },
  show: {
    scale: 1,
    opacity: 1,
    transition: {
      type: 'spring' as const,
      stiffness: 200,
      damping: 15
    }
  },
  pulse: {
    scale: [1, 1.1, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut' as const
    }
  }
};

export const AnimatedTimeline: FC = () => {
  return (
    <div className='max-w-6xl mx-auto'>
      {/* Desktop: Горизонтальный layout */}
      <div className='hidden lg:block'>
        <motion.div
          className='relative pt-8'
          variants={containerVariants}
          initial='hidden'
          whileInView='show'
          viewport={{ once: true, amount: 0.3 }}>
          {/* Горизонтальная линия прогресса */}
          <div className='absolute top-14 left-[10%] right-[10%] h-1 bg-muted/30'>
            <motion.div
              className='h-full bg-linear-to-r from-primary to-primary/70'
              initial={{ width: '0%' }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: 'easeOut', delay: 0.5 }}
            />
          </div>

          <div className='grid grid-cols-4 gap-6'>
            {steps.map(step => (
              <motion.div key={step.number} className='relative' variants={stepVariants}>
                {/* Номер шага с пульсацией */}
                <motion.div
                  className='flex items-center justify-center w-14 h-14 rounded-full bg-primary text-primary-foreground font-bold text-xl mb-8 mx-auto relative z-10 shadow-lg'
                  variants={numberVariants}
                  whileHover={{ scale: 1.15 }}>
                  {step.number}
                </motion.div>

                {/* Карточка с контентом */}
                <motion.div
                  className='bg-card rounded-lg p-6 shadow-lg border border-border h-full'
                  whileHover={{
                    scale: 1.05,
                    boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)'
                  }}
                  transition={{ duration: 0.2 }}>
                  <h3 className='text-lg font-semibold text-foreground mb-2'>{step.title}</h3>
                  <p className='text-sm text-muted-foreground'>{step.description}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Mobile/Tablet: Вертикальный timeline */}
      <div className='lg:hidden'>
        <motion.div
          className='relative pl-10'
          variants={containerVariants}
          initial='hidden'
          whileInView='show'
          viewport={{ once: true, amount: 0.2 }}>
          {/* Вертикальная линия прогресса */}
          <div className='absolute left-7 top-8 bottom-8 w-1 bg-muted/30'>
            <motion.div
              className='w-full bg-linear-to-b from-primary to-primary/70'
              initial={{ height: '0%' }}
              whileInView={{ height: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
            />
          </div>

          <div className='space-y-8'>
            {steps.map(step => (
              <motion.div key={step.number} className='relative' variants={stepVariants}>
                {/* Номер шага */}
                <motion.div
                  className='absolute -left-10 top-0 flex items-center justify-center w-14 h-14 rounded-full bg-primary text-primary-foreground font-bold text-xl shadow-lg'
                  variants={numberVariants}>
                  {step.number}
                </motion.div>

                {/* Карточка с контентом */}
                <motion.div
                  className='bg-card rounded-lg p-6 shadow-lg border border-border ml-10'
                  whileHover={{
                    scale: 1.02,
                    boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)'
                  }}>
                  <h3 className='text-lg font-semibold text-foreground mb-2'>{step.title}</h3>
                  <p className='text-sm text-muted-foreground'>{step.description}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
