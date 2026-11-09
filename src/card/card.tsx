import { cx } from 'class-variance-authority';
import s from './card.module.css';

/** Карточка контейнер. */
function Card({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="card" className={cx(s.card, className)} {...props} />;
}

/** Хедер карточки. */
function CardHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-header"
      className={cx(s.header, className)}
      {...props}
    />
  );
}

/** Заголовок карточки. */
function CardTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <h4 data-slot="card-title" className={cx(s.title, className)} {...props} />
  );
}

/** Описание карточки. */
function CardDescription({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <p
      data-slot="card-description"
      className={cx(s.description, className)}
      {...props}
    />
  );
}

/** Область действий карточки. */
function CardAction({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-action"
      className={cx(s.action, className)}
      {...props}
    />
  );
}

/** Контент карточки. */
function CardContent({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-content"
      className={cx(s.content, className)}
      {...props}
    />
  );
}

/** Футер карточки. */
function CardFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-footer"
      className={cx(s.footer, className)}
      {...props}
    />
  );
}

export {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
};
