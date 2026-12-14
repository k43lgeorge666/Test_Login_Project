import {test, expect} from '@playwright/test'
import { URL_Page } from '../../PageObjects/URL_Page'
import { List_Automation_Courses } from '../../PageObjects/Test_Table/List_Automation_Courses'


const waiting_time = 1000

//LIST ANY COURSE LISTED BY ID, COURSE NAME, LANGUAGE, LEVEL OR ENROLLMENT

test('Verify any automation course with any language sorted by ID is listed',async({page})=>
{
    const get_url = new URL_Page(page)
    const list_courses = new List_Automation_Courses(page)

    await get_url.GetURL()
    await list_courses.List_all_courses_all_levels("col_id")
    await page.waitForTimeout(waiting_time)
    await list_courses.Verify_the_courses_are_sorted_by_ID("1517620")
})

test('Verify any automation course with any language sorted by Course name is listed',async({page})=>
{
    const get_url = new URL_Page(page)
    const list_courses = new List_Automation_Courses(page)

    await get_url.GetURL()
    await list_courses.List_all_courses_all_levels("col_course")
    await page.waitForTimeout(waiting_time)
    await list_courses.Verify_the_courses_are_sorted_by_Course_name("Advanced Selenium")
})

test('Verify any automation course with any language sorted by language is listed',async({page})=>
{
    const get_url = new URL_Page(page)
    const list_courses = new List_Automation_Courses(page)

    await get_url.GetURL()
    await list_courses.List_all_courses_all_levels("col_lang")
    await page.waitForTimeout(waiting_time)
    await list_courses.Verify_the_courses_are_sorted_by_Language("Any")
})

test('Verify any automation course with any language sorted by level is listed',async({page})=>
{
    const get_url = new URL_Page(page)
    const list_courses = new List_Automation_Courses(page)

    await get_url.GetURL()
    await list_courses.List_all_courses_all_levels("col_level")
    await page.waitForTimeout(waiting_time)
    await list_courses.Verify_the_courses_are_sorted_by_Level("Advanced")
})

test('Verify any automation course with any language sorted by enrollment is listed',async({page})=>
{
    const get_url = new URL_Page(page)
    const list_courses = new List_Automation_Courses(page)

    await get_url.GetURL()
    await list_courses.List_all_courses_all_levels("col_enroll")
    await page.waitForTimeout(waiting_time)
    await list_courses.Verify_the_courses_are_sorted_by_Enrollment("1365")
})

//LIST ANY COURSE SORTED BY ID FOR BEGINNER, INTERMEDIATE OR ADVANCED LEVELS

test('Verify all courses are sorted by ID for any language with beginner level',async({page})=>
{
    const get_url = new URL_Page(page)
    const list_courses = new List_Automation_Courses(page)

    await get_url.GetURL()
    await list_courses.List_all_courses_sorted_by_ID_for_beginner_course_level("col_id")
    await page.waitForTimeout(waiting_time)
    await list_courses.Verify_the_courses_are_sorted_by_Level("Beginner")
})

test('Verify all courses are sorted by ID for any language with intermediate level',async({page})=>
{
    const get_url = new URL_Page(page)
    const list_courses = new List_Automation_Courses(page)

    await get_url.GetURL()
    await list_courses.List_all_courses_sorted_by_ID_for_intermediate_course_level("col_id")
    await page.waitForTimeout(waiting_time)
    await list_courses.Verify_the_courses_are_sorted_by_Level("Intermediate")
})

test('Verify all courses are sorted by ID for any language with advanced level',async({page})=>
{
    const get_url = new URL_Page(page)
    const list_courses = new List_Automation_Courses(page)

    await get_url.GetURL()
    await list_courses.List_all_courses_sorted_by_ID_for_advanced_course_level("col_id")
    await page.waitForTimeout(waiting_time)
    await list_courses.Verify_the_courses_are_sorted_by_Level("Advanced")
})