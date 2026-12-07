import { expect, Locator, Page } from "@playwright/test";

export class List_Automation_Courses
{
    private readonly Sort_by_id:Locator
    private readonly Practice_menu:Locator
    private readonly Test_Table_Page_option:Locator
    private readonly First_id_value:Locator
    private readonly First_course_value:Locator
    private readonly First_language_value:Locator
    private readonly First_level_value:Locator
    private readonly First_enrollment_value:Locator
    private readonly Java_radio_button:Locator
    private readonly Language_value1:Locator
    private readonly Language_value2:Locator
    private readonly Java_course_name1:Locator
    private readonly Java_course_name2:Locator
    private readonly Level_column1:Locator
    private readonly Level_column2:Locator
    private readonly Java_enroll_value1:Locator
    private readonly Java_enroll_value2:Locator
    private readonly Python_radio_button:Locator
    private readonly Python_first_id_column:Locator
    private readonly Python_second_id_column:Locator
    private readonly Python_course_name1:Locator
    private readonly Python_course_name2:Locator
    private readonly Python_enroll_column1:Locator
    private readonly Python_enroll_column2:Locator
    private readonly Beginner_level:Locator
    private readonly Intermediate_level:Locator
    private readonly Advanced_level:Locator
    private readonly No_matching_courses_message:Locator
    private readonly Java_first_id_value:Locator
    private readonly Java_Course_name:Locator

    
    constructor(page:Page)
    {
        this.Sort_by_id = page.locator("//select[@id='sortBy']")
        this.Practice_menu = page.locator("#menu-item-20")
        this.Test_Table_Page_option = page.getByText("Test Table")
        this.First_id_value = page.locator("//td[normalize-space()='1517620']")
        this.First_course_value = page.locator("//td[normalize-space()='Advanced Selenium']")
        this.First_language_value = page.locator("//td[normalize-space()='Any']")
        this.First_level_value = page.locator("//tbody/tr[1]/td[4]")
        this.First_enrollment_value = page.locator("//td[normalize-space()='1365']")
        this.Java_radio_button = page.locator("//input[@value='Java']")
        this.Language_value1 = page.locator("//tbody/tr[1]/td[3]")
        this.Language_value2 = page.locator("//tbody/tr[2]/td[3]")
        this.Java_course_name1 = page.locator("//td[normalize-space()='Advanced Selenium']")
        this.Java_course_name2 = page.locator("//td[normalize-space()='Java for Testers']")
        this.Level_column1 = page.locator("//tbody/tr[1]/td[4]")
        this.Level_column2 = page.locator("//tbody/tr[2]/td[4]")
        this.Java_enroll_value1 = page.locator("//td[normalize-space()='2207']")
        this.Java_enroll_value2 = page.locator("//td[normalize-space()='2667']")
        this.Python_radio_button = page.locator("//input[@value='Python']")
        this.Python_first_id_column = page.locator("//td[normalize-space()='4824578']")
        this.Python_second_id_column = page.locator("//td[normalize-space()='5393658']")
        this.Python_course_name1 = page.locator("//td[normalize-space()='Python for Testers']")
        this.Python_course_name2 = page.locator("//td[normalize-space()='Selenium with Python']")
        this.Python_enroll_column1 = page.locator("//td[normalize-space()='1365']")
        this.Python_enroll_column2 = page.locator("//td[normalize-space()='10705']")
        this.Beginner_level = page.locator("//input[@value='Beginner']")
        this.Intermediate_level = page.locator("//input[@value='Intermediate']")
        this.Advanced_level = page.locator("//input[@value='Advanced']")
        this.No_matching_courses_message = page.locator("//div[@id='noData']")
        
    }

    //LIST AL COURSES

    async List_all_courses_all_levels(sort_value:string)
    {
        await this.Practice_menu.click();
        await this.Test_Table_Page_option.click();
        await this.Sort_by_id.selectOption(sort_value)

    }
    
    //LIST JAVA COURSES

    async List_java_courses_in_all_levels(sort_value:string)
    {
        await this.Practice_menu.click();
        await this.Test_Table_Page_option.click();
        await this.Java_radio_button.click()
        await this.Sort_by_id.selectOption(sort_value)

    }

    async List_java_courses_sorted_by_ID_for_beginner_course_level(sort_value:string)
    {
        await this.Practice_menu.click()
        await this.Test_Table_Page_option.click();
        await this.Java_radio_button.click()
        await this.Beginner_level.check()
        await this.Intermediate_level.uncheck()
        await this.Advanced_level.uncheck()
        await this.Sort_by_id.selectOption(sort_value)
    }

    async List_java_courses_sorted_by_ID_for_intermediate_course_level(sort_value:string)
    {
        await this.Practice_menu.click()
        await this.Test_Table_Page_option.click();
        await this.Java_radio_button.click()
        await this.Beginner_level.uncheck()
        await this.Intermediate_level.check()
        await this.Advanced_level.uncheck()
        await this.Sort_by_id.selectOption(sort_value)
    }

    async List_java_courses_sorted_by_ID_for_advanced_course_level(sort_value:string)
    {
        await this.Practice_menu.click()
        await this.Test_Table_Page_option.click();
        await this.Java_radio_button.click()
        await this.Beginner_level.uncheck()
        await this.Intermediate_level.uncheck()
        await this.Advanced_level.check()
        await this.Sort_by_id.selectOption(sort_value)
    }



    //LIST PYTHON COURSES

    async List_python_courses_in_all_levels(sort_value:string)
    {
        await this.Practice_menu.click();
        await this.Test_Table_Page_option.click();
        await this.Python_radio_button.click()
        await this.Sort_by_id.selectOption(sort_value)

    }

    async List_python_courses_sorted_by_ID_for_beginner_course_level(sort_value:string)
    {
        await this.Practice_menu.click()
        await this.Test_Table_Page_option.click();
        await this.Python_radio_button.click()
        await this.Beginner_level.check()
        await this.Intermediate_level.uncheck()
        await this.Advanced_level.uncheck()
        await this.Sort_by_id.selectOption(sort_value)
    }

    async List_python_courses_sorted_by_ID_for_intermediate_course_level(sort_value:string)
    {
        await this.Practice_menu.click()
        await this.Test_Table_Page_option.click();
        await this.Python_radio_button.click()
        await this.Beginner_level.uncheck()
        await this.Intermediate_level.check()
        await this.Advanced_level.uncheck()
        await this.Sort_by_id.selectOption(sort_value)
    }

    async List_python_courses_sorted_by_ID_for_advanced_course_level(sort_value:string)
    {
        await this.Practice_menu.click()
        await this.Test_Table_Page_option.click();
        await this.Python_radio_button.click()
        await this.Beginner_level.uncheck()
        await this.Intermediate_level.uncheck()
        await this.Advanced_level.check()
        await this.Sort_by_id.selectOption(sort_value)
    }

    // ALL COURSES VERIFICATION

    async Verify_the_courses_are_sorted_by_ID()
    {
        await expect(this.First_id_value).toHaveText("1517620")
    }

    async Verify_the_courses_are_sorted_by_Course_name()
    {
        await expect(this.First_course_value).toHaveText("Advanced Selenium")
    }

    async Verify_the_courses_are_sorted_by_Language()
    {
        await expect(this.First_language_value).toHaveText("Any")
    }

    async Verify_the_courses_are_sorted_by_Level()
    {
        await expect(this.First_level_value).toHaveText("Advanced")
    }

    async Verify_the_courses_are_sorted_by_Enrollment()
    {
        await expect(this.First_enrollment_value).toHaveText("1365")
    }

  
    // JAVA COURSES VERIFICATION

    async Verify_the_courses_are_sorted_by_Java_course_name()
    {
        await expect(this.Java_course_name1).toHaveText("Advanced Selenium")
        await expect(this.Java_course_name2).toHaveText("Java for Testers")
    }

    async Verify_the_courses_are_sorted_by_Java_Language_only()
    {
        await expect(this.Language_value1).toHaveText("Java")
        await expect(this.Language_value2).toHaveText("Java")
    }
    
    async Verify_the_courses_are_sorted_by_Java_Level_only(level:string)
    {
        await expect(this.Level_column1).toHaveText(level)
        await expect(this.Level_column2).toHaveText(level)
    }

    async Verify_the_courses_are_sorted_by_Java_Enrollments_only()
    {
        await expect(this.Java_enroll_value1).toHaveText("2207")
        await expect(this.Java_enroll_value2).toHaveText("2667")
    }

 
    //PYTHON COURSES VERIFICATION

    async Verify_the_courses_are_sorted_by_Python_ID()
    {
        await expect(this.Python_first_id_column).toHaveText("4824578")
        await expect(this.Python_second_id_column).toHaveText("5393658")
    }

    async Verify_the_courses_are_sorted_by_Python_course_name()
    {
        await expect(this.Python_course_name1).toHaveText("Python for Testers")
        await expect(this.Python_course_name2).toHaveText("Selenium with Python")
    }

    async Verify_the_courses_are_sorted_by_Python_Language_only()
    {
        await expect(this.Language_value1).toHaveText("Python")
        await expect(this.Language_value2).toHaveText("Python")
    }
    
    async Verify_the_courses_are_sorted_by_Python_Level_only(level1:string, level2:string)
    {
        await expect(this.Level_column1).toHaveText(level1)
        await expect(this.Level_column2).toHaveText(level2)
    }

    async Verify_the_courses_are_sorted_by_Python_Enrollments_only()
    {
        await expect(this.Python_enroll_column1).toHaveText("1365")
        await expect(this.Python_enroll_column2).toHaveText("10705")
    }

    async Verify_the_courses_are_sorted_by_ID_for_intermediate_advanced_level_courses()
    {
        await expect(this.No_matching_courses_message).toHaveText("No matching courses.")
    }

}