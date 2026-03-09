let today = new Date();
let today2 = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
console.log(today2);
let date2 =today.getDate();
let month2 = today.getMonth()+1;
let year2 = today.getFullYear();
console.log(today);
console.log(year2,month2,date2);
let year1,month1,date1;
function values(){
    year1 = document.getElementById("year").value;
    year1 = Number(year1);
    if ((typeof(year1) === "number") && (year1<=year2) && (year1 >0) ){
        month1 = document.getElementById("month").value;
        month1 = Number(month1);
        if ((typeof(month1) === "number") && month1<=12 && (month1 >0)){
            date1 = document.getElementById("date").value;
            date1 = Number(date1);
            if ((typeof(date1) === "number") && (date1 >0) && ((month1 == 1 || month1 == 3 || month1 == 5 || month1 == 7 || month1 == 8 || month1 == 10 || month1 == 12) && (date1<=31)) ){
                console.log(year1,month1,date1);
                calculate1(); 
            }
            else if ((typeof(date1) === "number") && (date1 >0) &&((month1 == 4 || month1 == 6 || month1 == 9 || month1 == 11) && (date1<=30))){
                console.log(year1,month1,date1);
                calculate1(); 
            }
            else if ((typeof(date1) === "number") && (date1 >0) && ((month1 == 2) && (((year1%400==0) || (year1%4==0 && year%100 !=0)) && (date1<=29)))){
                console.log(year1,month1,date1);
                calculate1(); 
            }
            else if ((typeof(date1) === "number") && (date1 >0) && ((month1 == 2) && (date1<=28))){
                console.log(year1,month1,date1);
                calculate1();
            }
            else {
                 alert("pls enter the valid Date");
            }
        }
        else {
            alert("pls enter the valid Month");
        }
    }
    else {
        alert("pls enter the valid Year");
    }
}
let year,month,date,today1;
function calculate1(){
    yy = String(year1);
    mm = String(month1).padStart(2, "0");
    dd = String(date1).padStart(2, "0");
    today1 = `${yy}-${mm}-${dd}`;
    console.log(today1);
    if(today1 > today2){
        alert("enter the valid input.");
        return;
    }
    if(today1 == today2){
        document.getElementById("year1").innerText = 18;
        document.getElementById("month1").innerText = 0;
        document.getElementById("date1").innerText = 0;
        document.getElementById("age").innerText="Your age : "+0+"Years, "+0+"months, "+0+"dates.";
        return;
    }
    year = year2-year1;
    month = month2-month1;
    date = Math.abs(date2-date1);
    day = (31+date2)-date1;
    console.log(year,month,date);
    console.log(year-18);
    if(year2 == year1 && month2 == month1 && date2 == date1 ){
        document.getElementById("year1").innerText = 18;
        document.getElementById("month1").innerText = 0;
        document.getElementById("date1").innerText = 0;
        document.getElementById("age").innerText="Your age : "+0+"Years, "+0+"months, "+0+"date."
    }
    if (year >= 18){
        console.log(year-18,month,date);
        document.getElementById("year1").innerText = year-18;
        document.getElementById("month1").innerText = month;
        document.getElementById("date1").innerText = date;
        document.getElementById("age").innerText="Your age : "+year+"Years, "+month+"months, "+date+"dates."
    }
    else {
        if ((month1 == 4 || month1 == 6 || month1 == 9 || month1 == 11)){
            console.log(17-year,11-month,(30-date2)+date1);
            console.log((((30-date2)+date1)<30)?11-month:12-month);
            m = ((30-date2)+date1<30)?11-month:12-month;
            y = (m == 12 )?18-year:17-year;
            d = ((30-date2)+date1<30)?((30-date2)+date1): (((30-date2)+date1)>30)?((30-date2)+date1)-30:30-((30-date2)+date1);
            m = (m == 12 )?0:m;
            document.getElementById("year1").innerText = y;
            document.getElementById("month1").innerText = m;
            document.getElementById("date1").innerText = d;
            d1 = (30<=d)?(d):(30-d);
            document.getElementById("age").innerText="Your age : "+year+"Years, "+month+"months, "+d1+"dates."
        }
        else if (((month1 == 2) && (((year1%400==0) || (year1%4==0 && year%100 !=0))))){
            console.log(17-year,11-month,(29-date2)+date1);
            m = ((29-date2)+date1<29)?11-month:12-month;
            y = (m == 12 )?18-year:17-year;
            d = ((29-date2)+date1<29)?((29-date2)+date1):(((29-date2)+date1)>29)?((29-date2)+date1)-29:29-((29-date2)+date1);
            m = (m == 12 )?0:m;
            document.getElementById("year1").innerText = y;
            document.getElementById("month1").innerText = m;
            document.getElementById("date1").innerText = d;
            d1 = (29<=d)?(d):(29-d);
            document.getElementById("age").innerText="Your age : "+year+"Years, "+month+"months, "+d1+"dates."
        }
        else if (month1 == 2){
            console.log(17-year,11-month,(28-date2)+date1);
            m = ((28-date2)+date1<28)?11-month:12-month;
            y = (m == 12 )?18-year:17-year;
            d = ((28-date2)+date1<28)?((28-date2)+date1):(((28-date2)+date1)>28)?((28-date2)+date1)-28:28-((28-date2)+date1);
            m = (m == 12 )?0:m;
            document.getElementById("year1").innerText = y;
            document.getElementById("month1").innerText = m;
            document.getElementById("date1").innerText = d;
            d1 = (28<=d)?(d):(28-d);
            document.getElementById("age").innerText="Your age : "+year+"Years, "+month+"months, "+d1+"dates."
        }
        else{
            console.log(17-year,11-month,(31-date2)+date1);
            console.log(((31-date2)+date1)-31);
            console.log((31-date2)+date1<31);
            m = ((31-date2)+date1<31)?11-month:12-month;
            y = (m == 12 )?18-year:17-year;
            d = ((31-date2)+date1<31)?((31-date2)+date1):(((31-date2)+date1)>31)?((31-date2)+date1)-31:31-((31-date2)+date1); 
            m = (m == 12 )?0:m;
            document.getElementById("year1").innerText = y;
            document.getElementById("month1").innerText = m;
            document.getElementById("date1").innerText = d;
            d1 = (31<=d)?(d):(31-d);
            document.getElementById("age").innerText="Your age : "+year+"Years, "+(month-1)+"months, "+d1+"dates."
        }
    }
}