export default function useTodaysDate() {
  const {t} = useI18n();

  let objToday = new Date();
  let weekday = new Array(
    t('WEEK_DAYS.sun'), 
    t('WEEK_DAYS.mon'), 
    t('WEEK_DAYS.tue'), 
    t('WEEK_DAYS.wed'), 
    t('WEEK_DAYS.thu'), 
    t('WEEK_DAYS.fri'), 
    t('WEEK_DAYS.sat')
  );
  let dayOfWeek = weekday[objToday.getDay()];
  let dayOfMonth = ( objToday.getDate() < 10) ? '0' + objToday.getDate() : objToday.getDate();
  let months = new Array(
    t('YEAR_MONTHS.jan'), 
    t('YEAR_MONTHS.feb'), 
    t('YEAR_MONTHS.mar'), 
    t('YEAR_MONTHS.apr'), 
    t('YEAR_MONTHS.may'), 
    t('YEAR_MONTHS.jun'), 
    t('YEAR_MONTHS.jul'), 
    t('YEAR_MONTHS.aug'), 
    t('YEAR_MONTHS.sep'), 
    t('YEAR_MONTHS.oct'), 
    t('YEAR_MONTHS.nov'), 
    t('YEAR_MONTHS.dec')
  );
  let curMonth = months[objToday.getMonth()];
  let curYear = objToday.getFullYear();
  let today = `${dayOfMonth}  ${curMonth}  ${curYear}`;

  return today;
}