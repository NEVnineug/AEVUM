/**
 * ВАКАНСІЇ (сторінка «Кар'єра»)
 * ---------------------------------------------------------------
 * Щоб додати вакансію — скопіюйте блок і заповніть поля.
 * status: 'open' — відкрита (кнопка «Відгукнутися»), 'soon' — відкриємо згодом.
 * Щоб приховати вакансію — видаліть блок або поставте hidden: true.
 * Тексти нижче — чернетка: перевірте вимоги й формат роботи.
 */
import type { Locale } from '../i18n';

type T = Record<Locale, string>;
type L = Record<Locale, string[]>;

export interface Role {
  id: string;
  status: 'open' | 'soon';
  hidden?: boolean;
  area: T;
  title: T;
  format: T;
  summary: T;
  tasks: L;
  must: L;
  plus: L;
}

export const roles: Role[] = [
  {
    id: 'mechanical',
    status: 'open',
    area: { uk: 'Механіка', en: 'Mechanics' },
    title: { uk: 'Інженер-конструктор', en: 'Mechanical Design Engineer' },
    format: { uk: 'Повна зайнятість · Україна, майстерня + гібрид', en: 'Full-time · Ukraine, workshop + hybrid' },
    summary: {
      uk: 'Проєктуватимете вузли маніпулятора, вісь Z і вакуумний захват — від ескізу до деталі, що працює на прототипі.',
      en: 'You will design the manipulator assemblies, the Z axis and the vacuum gripper — from sketch to a part running on the prototype.',
    },
    tasks: {
      uk: ['Проєктування механічних вузлів і рам у CAD', 'Розрахунки навантажень, жорсткості та кінематики', 'Підготовка креслень і документації для виготовлення', 'Складання, тестування й доопрацювання прототипу'],
      en: ['Designing mechanical assemblies and frames in CAD', 'Load, stiffness and kinematics calculations', 'Preparing drawings and documentation for manufacturing', 'Assembling, testing and refining the prototype'],
    },
    must: {
      uk: ['Досвід конструювання машин або обладнання від 2 років', 'Впевнена робота в SolidWorks, Fusion 360 або аналогах', 'Розуміння технологій виготовлення: механообробка, листовий метал, профіль'],
      en: ['2+ years designing machines or equipment', 'Confident with SolidWorks, Fusion 360 or similar', 'Understanding of manufacturing: machining, sheet metal, aluminium profiles'],
    },
    plus: {
      uk: ['Досвід з лінійними осями, приводами, пневматикою чи вакуумом', 'Знайомство з деревообробним обладнанням'],
      en: ['Experience with linear axes, drives, pneumatics or vacuum', 'Familiarity with woodworking machinery'],
    },
  },
  {
    id: 'controls',
    status: 'open',
    area: { uk: 'Електроніка та керування', en: 'Electronics & controls' },
    title: { uk: 'Інженер систем керування', en: 'Controls Engineer' },
    format: { uk: 'Повна зайнятість · Україна, майстерня + гібрид', en: 'Full-time · Ukraine, workshop + hybrid' },
    summary: {
      uk: 'Відповідатимете за те, щоб приводи, датчики й безпека системи працювали злагоджено та передбачувано.',
      en: 'You will make sure the system’s drives, sensors and safety work together reliably and predictably.',
    },
    tasks: {
      uk: ['Вибір і налаштування приводів, контролерів і датчиків', 'Розробка логіки керування рухом та аварійних станів', 'Проєктування електричних схем і шаф керування', 'Обмін сигналами з верстатом і тестування на виробництві'],
      en: ['Selecting and tuning drives, controllers and sensors', 'Developing motion control and emergency-state logic', 'Designing wiring diagrams and control cabinets', 'Signal exchange with the machine and on-site testing'],
    },
    must: {
      uk: ['Досвід з промисловою автоматизацією або робототехнікою від 2 років', 'Робота з сервоприводами, ПЛК або вбудованими контролерами', 'Розуміння вимог функціональної безпеки обладнання'],
      en: ['2+ years in industrial automation or robotics', 'Hands-on with servo drives, PLCs or embedded controllers', 'Understanding of machinery functional safety requirements'],
    },
    plus: {
      uk: ['C/C++ для мікроконтролерів', 'Досвід з EtherCAT, CANopen або Modbus'],
      en: ['C/C++ for microcontrollers', 'Experience with EtherCAT, CANopen or Modbus'],
    },
  },
  {
    id: 'software',
    status: 'open',
    area: { uk: 'Програмне забезпечення', en: 'Software' },
    title: { uk: 'Розробник ПЗ для робототехніки', en: 'Robotics Software Engineer' },
    format: { uk: 'Повна зайнятість · Україна, гібрид', en: 'Full-time · Ukraine, hybrid' },
    summary: {
      uk: 'Створюватимете програмне забезпечення, яке планує цикл подачі, розпізнає плиту й показує оператору, що відбувається.',
      en: 'You will build the software that plans the feeding cycle, recognises the panel and shows the operator what is going on.',
    },
    tasks: {
      uk: ['Логіка циклу: планування завдань і обробка помилок', 'Машинний зір: позиція плити, зчитування кодів', 'Інтерфейс оператора на сенсорній панелі', 'Збір даних про роботу системи та простої'],
      en: ['Cycle logic: task planning and error handling', 'Machine vision: panel position, code reading', 'Operator interface on a touch panel', 'Collecting data on system operation and downtime'],
    },
    must: {
      uk: ['Комерційний досвід розробки на Python або C++ від 2 років', 'Досвід роботи з обладнанням, датчиками чи камерами', 'Linux, Git, звичка писати тести'],
      en: ['2+ years of commercial development in Python or C++', 'Experience working with hardware, sensors or cameras', 'Linux, Git and a habit of writing tests'],
    },
    plus: {
      uk: ['ROS 2, OpenCV', 'Досвід інтеграції з ERP/MES або промисловими протоколами'],
      en: ['ROS 2, OpenCV', 'Experience integrating with ERP/MES or industrial protocols'],
    },
  },
  {
    id: 'field',
    status: 'soon',
    area: { uk: 'Впровадження', en: 'Deployment' },
    title: { uk: 'Інженер з впровадження', en: 'Field Application Engineer' },
    format: { uk: 'Повна зайнятість · Україна, роз’їзний характер', en: 'Full-time · Ukraine, with travel' },
    summary: {
      uk: 'Встановлюватимете систему на виробництвах пілотних партнерів, навчатимете операторів і збиратимете зворотний зв’язок. Відкриємо позицію зі стартом пілотів.',
      en: 'You will install the system at pilot partners’ plants, train operators and collect feedback. The position opens when pilots start.',
    },
    tasks: {
      uk: ['Аудит ділянок і підготовка до встановлення', 'Монтаж, налаштування й запуск системи', 'Навчання операторів і технологів', 'Збір даних і передача досвіду команді розробки'],
      en: ['Site audits and installation planning', 'Installing, tuning and commissioning the system', 'Training operators and process engineers', 'Collecting data and feeding experience back to the team'],
    },
    must: {
      uk: ['Досвід пусконалагодження промислового обладнання', 'Готовність до відряджень по Україні', 'Уміння спілкуватися з людьми на виробництві'],
      en: ['Experience commissioning industrial equipment', 'Willingness to travel across Ukraine', 'Ability to work with people on the shop floor'],
    },
    plus: {
      uk: ['Досвід у меблевому виробництві', 'Польська або англійська мова'],
      en: ['Furniture manufacturing experience', 'Polish or English'],
    },
  },
];
