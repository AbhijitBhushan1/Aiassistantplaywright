import { expect, test } from '@playwright/test';
import moment from 'moment';

const datePickerUrl = 'https://www.testmuai.com/selenium-playground/bootstrap-date-picker-demo/';

test('calendar date range inputs', async ({ page }) => {
  await page.goto(datePickerUrl);

  const startDate = moment().subtract(7, 'days').format('DD/MM/YYYY');
  const endDate = moment().subtract(2, 'days').format('DD/MM/YYYY');
  const startDateInput = page.getByRole('textbox', { name: 'Start date' });
  const endDateInput = page.getByRole('textbox', { name: 'End date' });

  await startDateInput.fill(startDate);
  await endDateInput.fill(endDate);

  await expect(startDateInput).toHaveValue(startDate);
  await expect(endDateInput).toHaveValue(endDate);
});

test('select a date with the calendar picker', async ({ page }) => {
  await page.goto(datePickerUrl);

  const dateInput = page.getByRole('textbox', { name: 'dd/mm/yyyy' });
  const targetDate = moment().subtract(2, 'days');
  await page.locator('.input-group.date .input-group-append').click();

  const displayedMonth = page.locator('.datepicker-days th.datepicker-switch');
  const previousMonth = page.locator('.datepicker-days th.prev');
  const nextMonth = page.locator('.datepicker-days th.next');
  const displayedDate = moment(await displayedMonth.textContent(), 'MMMM YYYY');
  const displayedMonthIndex = displayedDate.year() * 12 + displayedDate.month();
  const targetMonthIndex = targetDate.year() * 12 + targetDate.month();
  const monthDifference = targetMonthIndex - displayedMonthIndex;
  const monthControl = monthDifference < 0 ? previousMonth : nextMonth;

  for (let month = 0; month < Math.abs(monthDifference); month += 1) {
    await monthControl.click();
  }

  const targetDay = page
    .locator('.datepicker-days td.day:not(.old):not(.new):not(.disabled)')
    .filter({ hasText: new RegExp(`^${targetDate.date()}$`) });
  await targetDay.click();

  await expect(dateInput).toHaveValue(targetDate.format('DD/MM/YYYY'));
});
