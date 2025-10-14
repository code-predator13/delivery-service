# 🎨 Tailwind CSS - Шпаргалка и Полезные Ссылки

## 📚 Официальные ресурсы:

- **Документация Tailwind CSS:** https://tailwindcss.com/docs
- **Tailwind Play (песочница):** https://play.tailwindcss.com/
- **Shadcn/ui компоненты:** https://ui.shadcn.com/docs/components
- **Shadcn примеры:** https://ui.shadcn.com/examples
- **Tailwind Cheat Sheet:** https://nerdcave.com/tailwind-cheat-sheet

## 🛠️ Полезные инструменты:

- **Flowbite Blocks (бесплатные блоки):** https://flowbite.com/blocks/
- **Tailwind UI (платные компоненты с превью):** https://tailwindui.com/components
- **Tailwind Toolbox (шаблоны):** https://www.tailwindtoolbox.com/
- **Heroicons (иконки):** https://heroicons.com/

---

## 🚀 Базовые паттерны

### Layout (Раскладка)

```jsx
// Контейнер с центрированием
<div className="container mx-auto">

// Flexbox - горизонтальная раскладка
<div className="flex items-center justify-between">
  <div>Left</div>
  <div>Right</div>
</div>

// Flexbox - вертикальная раскладка
<div className="flex flex-col items-center gap-4">
  <div>Top</div>
  <div>Bottom</div>
</div>

// Grid - 3 колонки
<div className="grid grid-cols-3 gap-4">
  <div>Col 1</div>
  <div>Col 2</div>
  <div>Col 3</div>
</div>

// Центрирование элемента на всю высоту экрана
<div className="flex items-center justify-center min-h-screen">
  <div>Centered content</div>
</div>
```

### Spacing (Отступы)

```jsx
// Padding (p = padding)
<div className="p-4">        // padding: 1rem (16px) со всех сторон
<div className="px-4 py-2">  // padding: 0.5rem сверху/снизу, 1rem слева/справа
<div className="pt-8">       // padding-top: 2rem

// Margin (m = margin)
<div className="m-4">        // margin: 1rem со всех сторон
<div className="mx-auto">    // margin: 0 auto (центрирование)
<div className="mt-6">       // margin-top: 1.5rem

// Gap (отступы между flex/grid элементами)
<div className="flex gap-2">     // gap: 0.5rem
<div className="grid gap-4">     // gap: 1rem

// Space between (отступы между дочерними элементами)
<div className="space-y-4">      // margin-top для всех детей кроме первого
<div className="space-x-2">      // margin-left для всех детей кроме первого
```

**Шкала отступов:**
- `1` = 0.25rem = 4px
- `2` = 0.5rem = 8px
- `4` = 1rem = 16px
- `6` = 1.5rem = 24px
- `8` = 2rem = 32px

### Width & Height (Ширина и Высота)

```jsx
// Width
<div className="w-full">        // width: 100%
<div className="w-1/2">         // width: 50%
<div className="w-64">          // width: 16rem (256px)
<div className="max-w-md">      // max-width: 28rem (448px)
<div className="min-w-0">       // min-width: 0

// Height
<div className="h-screen">      // height: 100vh
<div className="h-full">        // height: 100%
<div className="h-64">          // height: 16rem
<div className="min-h-screen">  // min-height: 100vh
```

### Typography (Типографика)

```jsx
// Размер текста
<p className="text-xs">         // font-size: 0.75rem
<p className="text-sm">         // font-size: 0.875rem
<p className="text-base">       // font-size: 1rem (16px)
<p className="text-lg">         // font-size: 1.125rem
<p className="text-xl">         // font-size: 1.25rem
<p className="text-2xl">        // font-size: 1.5rem

// Насыщенность шрифта
<p className="font-light">      // font-weight: 300
<p className="font-normal">     // font-weight: 400
<p className="font-medium">     // font-weight: 500
<p className="font-semibold">   // font-weight: 600
<p className="font-bold">       // font-weight: 700

// Выравнивание текста
<p className="text-left">
<p className="text-center">
<p className="text-right">

// Высота строки
<p className="leading-tight">   // line-height: 1.25
<p className="leading-normal">  // line-height: 1.5
<p className="leading-loose">   // line-height: 2
```

### Colors (Цвета - используют CSS переменные из index.css)

```jsx
// Background
<div className="bg-background">     // Основной фон
<div className="bg-card">           // Фон карточки
<div className="bg-primary">        // Акцентный цвет (синий)
<div className="bg-secondary">      // Вторичный цвет
<div className="bg-destructive">    // Красный для ошибок
<div className="bg-muted">          // Приглушённый фон

// Text
<p className="text-foreground">           // Основной текст
<p className="text-primary">              // Акцентный текст
<p className="text-muted-foreground">     // Приглушённый текст
<p className="text-destructive">          // Красный текст (ошибки)

// Border
<div className="border border-border">    // Граница
<div className="border-2 border-primary"> // Толстая синяя граница
```

### Effects (Эффекты)

```jsx
// Скругление углов
<div className="rounded">           // border-radius: 0.25rem
<div className="rounded-md">        // border-radius: 0.375rem
<div className="rounded-lg">        // border-radius: 0.5rem
<div className="rounded-full">      // border-radius: 9999px (круг)

// Тени
<div className="shadow-sm">         // Маленькая тень
<div className="shadow-md">         // Средняя тень
<div className="shadow-lg">         // Большая тень

// Transition (анимация)
<div className="transition-all">    // transition: all 0.2s
<div className="duration-300">      // transition-duration: 300ms
```

### Interactive States (Интерактивные состояния)

```jsx
// Hover (при наведении)
<button className="bg-blue-500 hover:bg-blue-600">

// Focus (при фокусе)
<input className="focus:ring-2 focus:ring-primary">

// Active (при клике)
<button className="active:scale-95">

// Disabled (когда disabled)
<button className="disabled:opacity-50 disabled:cursor-not-allowed">

// Group hover (hover на родителе влияет на ребёнка)
<div className="group">
  <p className="group-hover:text-blue-500">Text changes on parent hover</p>
</div>
```

---

## 📱 Адаптивный дизайн (Responsive)

**Breakpoints:**
- `sm:` - от 640px (телефоны в альбомной ориентации)
- `md:` - от 768px (планшеты)
- `lg:` - от 1024px (маленькие ноутбуки)
- `xl:` - от 1280px (десктопы)
- `2xl:` - от 1536px (большие экраны)

```jsx
// Адаптивная ширина
<div className="w-full md:w-1/2 lg:w-1/3">
  {/* Мобилка: 100%, Планшет: 50%, Десктоп: 33% */}
</div>

// Адаптивный текст
<h1 className="text-2xl md:text-4xl lg:text-6xl">
  {/* Растёт на больших экранах */}
</h1>

// Скрыть на мобилке, показать на десктопе
<div className="hidden md:block">
  Desktop only content
</div>

// Показать только на мобилке
<div className="block md:hidden">
  Mobile only content
</div>

// Адаптивный flex
<div className="flex-col md:flex-row">
  {/* Вертикально на мобилке, горизонтально на планшете+ */}
</div>

// Адаптивный grid
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {/* 1 колонка на мобилке, 2 на планшете, 3 на десктопе */}
</div>
```

---

## 🎨 Примеры готовых компонентов

### Карточка (Card)

```jsx
<div className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
  <h3 className="text-xl font-bold mb-2">Заголовок</h3>
  <p className="text-gray-600">Описание карточки</p>
</div>
```

### Кнопка (Button)

```jsx
// Primary кнопка
<button className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors">
  Нажми меня
</button>

// Outline кнопка
<button className="px-4 py-2 border border-blue-500 text-blue-500 rounded-md hover:bg-blue-50 transition-colors">
  Outline
</button>

// Ghost кнопка
<button className="px-4 py-2 text-blue-500 hover:bg-blue-50 rounded-md transition-colors">
  Ghost
</button>
```

### Форма (Form)

```jsx
<form className="space-y-4 max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
  <div className="space-y-2">
    <label className="block text-sm font-medium text-gray-700">
      Email
    </label>
    <input
      type="email"
      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      placeholder="your@email.com"
    />
  </div>

  <button
    type="submit"
    className="w-full px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
  >
    Отправить
  </button>
</form>
```

### Навигация (Navigation)

```jsx
<nav className="flex items-center justify-between p-4 bg-white shadow-md">
  <div className="text-xl font-bold">Logo</div>

  <div className="hidden md:flex gap-6">
    <a href="#" className="hover:text-blue-500 transition-colors">Главная</a>
    <a href="#" className="hover:text-blue-500 transition-colors">О нас</a>
    <a href="#" className="hover:text-blue-500 transition-colors">Контакты</a>
  </div>

  <button className="px-4 py-2 bg-blue-500 text-white rounded-md">
    Войти
  </button>
</nav>
```

### Grid галерея
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
  {items.map(item => (
    <div key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <img src={item.image} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="font-bold">{item.title}</h3>
        <p className="text-gray-600">{item.description}</p>
      </div>
    </div>
  ))}
</div>
```

---

## 🎯 Полезные комбинации для delivery-service

### Карточка заказа

```jsx
<div className="p-4 bg-card rounded-lg border border-border hover:shadow-md transition-shadow">
  <div className="flex items-center justify-between mb-2">
    <h3 className="text-lg font-semibold">Заказ #123</h3>
    <span className="px-2 py-1 bg-primary/10 text-primary text-sm rounded-md">
      В пути
    </span>
  </div>
  <p className="text-sm text-muted-foreground">Москва → Санкт-Петербург</p>
  <div className="mt-4 flex items-center justify-between">
    <span className="text-lg font-bold">2500 ₽</span>
    <button className="px-3 py-1 bg-primary text-primary-foreground rounded-md text-sm">
      Подробнее
    </button>
  </div>
</div>
```

### Форма создания заказа

```jsx
<div className="max-w-2xl mx-auto p-6 bg-card rounded-lg border border-border">
  <h2 className="text-2xl font-bold mb-6">Создать заказ</h2>

  <form className="space-y-4">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="space-y-2">
        <label className="text-sm font-medium">Откуда</label>
        <input
          className="w-full px-3 py-2 border border-input rounded-md bg-background focus:ring-2 focus:ring-ring"
          placeholder="Город отправления"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Куда</label>
        <input
          className="w-full px-3 py-2 border border-input rounded-md bg-background focus:ring-2 focus:ring-ring"
          placeholder="Город назначения"
        />
      </div>
    </div>

    <button className="w-full py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors">
      Создать заказ
    </button>
  </form>
</div>
```

### Список курьеров

```jsx
<div className="space-y-3">
  {couriers.map(courier => (
    <div key={courier.id} className="flex items-center gap-4 p-4 bg-card rounded-lg border border-border">
      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
        <span className="text-lg font-bold">{courier.name[0]}</span>
      </div>

      <div className="flex-1">
        <h4 className="font-semibold">{courier.name}</h4>
        <p className="text-sm text-muted-foreground">⭐ {courier.rating} · {courier.deliveries} доставок</p>
      </div>

      <button className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm">
        Выбрать
      </button>
    </div>
  ))}
</div>
```

---

## 💡 Советы и Best Practices

### 1. Не дублируй классы - создавай компоненты

```jsx
// ❌ Плохо
<button className="px-4 py-2 bg-blue-500 text-white rounded">Save</button>
<button className="px-4 py-2 bg-blue-500 text-white rounded">Cancel</button>

// ✅ Хорошо - используй shadcn Button или создай свой
import { Button } from "@/components/ui/button"
<Button>Save</Button>
<Button>Cancel</Button>
```

### 2. Используй семантические цвета (CSS переменные)

```jsx
// ❌ Плохо - жёсткие цвета
<div className="bg-blue-500 text-white">

// ✅ Хорошо - семантические цвета
<div className="bg-primary text-primary-foreground">
```

### 3. Группируй классы логически

```jsx
// ✅ Хорошо - читаемо
<div className="
  flex items-center justify-between
  w-full max-w-md mx-auto
  p-4 m-2
  bg-card border border-border rounded-lg
  text-foreground
  hover:shadow-md transition-shadow
">
```

### 4. Mobile-first подход

```jsx
// ✅ Сначала мобильные стили, потом desktop
<div className="text-sm md:text-base lg:text-lg">
  {/* По умолчанию маленький (мобилка), растёт на больших экранах */}
</div>
```

### 5. Используй cn() функцию для условных классов

```jsx
import { cn } from "@/lib/utils"

<div className={cn(
  "px-4 py-2 rounded-md",
  isActive && "bg-primary text-white",
  isDisabled && "opacity-50 cursor-not-allowed"
)}>
```

---

## 🔍 Как быстро найти нужный класс?

1. **Гугли:** "tailwind css flex center" → найдёшь `flex items-center justify-center`
2. **Документация:** https://tailwindcss.com/docs - поиск работает отлично
3. **Автодополнение в VSCode:** установи расширение "Tailwind CSS IntelliSense"
4. **Shadcn примеры:** смотри код готовых компонентов на https://ui.shadcn.com

---

## 🎓 План обучения (3 недели)

**Неделя 1: Основы**
- [ ] Layout: flex, grid, w-*, h-*
- [ ] Spacing: p-*, m-*, gap-*
- [ ] Typography: text-*, font-*
- Практика: Сделай простую карточку и форму

**Неделя 2: Продвинутые**
- [ ] Colors: bg-*, text-*, border-*
- [ ] Effects: hover:, focus:, transition
- [ ] Responsive: md:, lg:, xl:
- Практика: Адаптивная навигация

**Неделя 3: Мастер**
- [ ] Создание кастомных компонентов
- [ ] Работа с CSS переменными
- [ ] Оптимизация и best practices
- Практика: Полноценная страница приложения

---

## 📌 Закрепи эти 10 паттернов - покроют 90% задач:

1. `flex items-center justify-between` - контейнер с пространством между элементами
2. `w-full max-w-md mx-auto` - центрированный контейнер ограниченной ширины
3. `space-y-4` - вертикальные отступы между элементами
4. `grid grid-cols-3 gap-4` - сетка из 3 колонок
5. `px-4 py-2` - padding по горизонтали и вертикали
6. `text-sm text-muted-foreground` - мелкий приглушённый текст
7. `bg-card border border-border rounded-lg` - стильная карточка
8. `hover:bg-accent transition-colors` - анимация при hover
9. `hidden md:block` - скрыть на мобилке, показать на десктопе
10. `focus:ring-2 focus:ring-ring` - кольцо при фокусе (для форм)

---

**Успехов в изучении Tailwind! 🚀**