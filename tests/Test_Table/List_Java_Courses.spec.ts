import {test, expect} from '@playwright/test'
import { URL_Page } from '../../PageObjects/URL_Page'
import { List_Automation_Courses } from '../../PageObjects/Test_Table/List_Automation_Courses'



const waiting_time = 1000

test('Verify all Java courses in all levels sorted by ID are listed',async({page})=>
{
    const get_url = new URL_Page(page)
    const list_courses = new List_Automation_Courses(page)

    await get_url.GetURL()
    await list_courses.List_java_courses_in_all_levels("col_id")
    await page.waitForTimeout(waiting_time)
    await list_courses.Verify_the_courses_are_sorted_by_ID("1517620")
})

test('Verify all Java courses in all levels sorted by Course name are listed',async({page})=>
{
    const get_url = new URL_Page(page)
    const list_courses = new List_Automation_Courses(page)

    await get_url.GetURL()
    await list_courses.List_java_courses_in_all_levels("col_course")
    await page.waitForTimeout(waiting_time)
    await list_courses.Verify_the_courses_are_sorted_by_Java_course_name("Advanced Selenium","Java for Testers")
})

test('Verify all Java courses in all levels sorted by language are listed',async({page})=>
{
    const get_url = new URL_Page(page)
    const list_courses = new List_Automation_Courses(page)

    await get_url.GetURL()
    await list_courses.List_java_courses_in_all_levels("col_lang")
    await page.waitForTimeout(waiting_time)
    await list_courses.Verify_the_courses_are_sorted_by_Java_Language_only("Java","Java")
})

test('Verify all Java courses in all levels sorted by Level are listed',async({page})=>
{
    const get_url = new URL_Page(page)
    const list_courses = new List_Automation_Courses(page)

    await get_url.GetURL()
    await list_courses.List_java_courses_in_all_levels("col_level")
    await page.waitForTimeout(waiting_time)
    await list_courses.Verify_the_courses_are_sorted_by_Java_Level_only("Advanced")
})

test('Verify all Java courses in all levels sorted by Enrollments are listed',async({page})=>
{
    const get_url = new URL_Page(page)
    const list_courses = new List_Automation_Courses(page)

    await get_url.GetURL()
    await list_courses.List_java_courses_in_all_levels("col_enroll")
    await page.waitForTimeout(waiting_time)
    await list_courses.Verify_the_courses_are_sorted_by_Java_Enrollments_only("2207","2667")
})

//List all java courses sorted only by Id for beginner, intermediate and advanced levels

test('Verify all Java courses sorted by Id with beginner level are displayed',async({page})=>
{
    const get_url = new URL_Page(page)
    const list_courses = new List_Automation_Courses(page)

    await get_url.GetURL()
    await list_courses.List_java_courses_sorted_by_ID_for_beginner_course_level("col_id")
    await page.waitForTimeout(waiting_time)
    await list_courses.Verify_the_courses_are_sorted_by_Java_Level_only("Beginner")
})

test('Verify all Java courses sorted by Id with Intermediate level are displayed',async({page})=>
{
    const get_url = new URL_Page(page)
    const list_courses = new List_Automation_Courses(page)

    await get_url.GetURL()
    await list_courses.List_java_courses_sorted_by_ID_for_intermediate_course_level("col_id")
    await page.waitForTimeout(waiting_time)
    await list_courses.Verify_the_courses_are_sorted_by_Java_Level_only("Intermediate")
})

test('Verify all Java courses sorted by Id with Advanced level are displayed',async({page})=>
{
    const get_url = new URL_Page(page)
    const list_courses = new List_Automation_Courses(page)

    await get_url.GetURL()
    await list_courses.List_java_courses_sorted_by_ID_for_advanced_course_level("col_id")
    await page.waitForTimeout(waiting_time)
    await list_courses.Verify_the_courses_are_sorted_by_Java_Level_only("Advanced")
})



