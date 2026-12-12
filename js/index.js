
var quoteSection=document.getElementById("quote-card"),
createSection=document.getElementById("create-card"),
signInSection=document.getElementById("signin-card");

var signOutBtn=document.getElementById("signout-btn"),
createBtn=document.getElementById("create-btn"),
signInBtn=document.getElementById("signin-btn"),
signtoquoteBtn=document.getElementById("signtoquote"),
createToQuoteBtn=document.getElementById("createtoquote");

function showCard(card)
{
    quoteSection.style.display="none";
    createSection.style.display="none";
    signInSection.style.display="none";
    card.style.display="block";
}

showCard(signInSection);

// sign in card :
//lama ykon f sign in u yclick signin yroh ll qoutes
// lama yclick create account yroh ll create card  

//create card
//lama ykon f create account u yclick signin yroh ll sign in card
//lama yclick  create account yroh ll qoutes card

//qoutes card
//lama ykon f elquotes u click sign out yroh ll sign in card
var createForm=document.getElementById("create-form");
var signInForm=document.getElementById("signin-form")

createBtn.addEventListener("click",function(){
    showCard(createSection);
});

signInBtn.addEventListener("click",function(){
    showCard(signInSection);
});

var passValidate=(string)=>{
    if(string.length<8)
    return false;
    return true;
}

var mailValidate=(string)=>{
    var flag=false;
    for(var i =0;i<string.length;i++)
    {
        if(string[i]=="@"&&i!=0&&i!=string.length-1)
        {
            flag=true;
            break;
        }
    }
    return flag;
}

function redBorder(element,error)//isvalid = p 
{
    if(error!="")element.classList.add("invalid");
    else element.classList.remove("invalid");
}

var successAlert=document.getElementById("successfullLogin");
successAlert.style.display="none";

var userName=document.getElementById("welcomehead");
userName.textContent="Welcome, User";
signInForm.addEventListener("submit",function(){
    event.preventDefault();
    var signEmail=document.getElementById("email").value;
    var signPass=document.getElementById("password").value;
    var valid = 2 ;
    var signpasserroe=document.getElementById("signPassError");
    if(!passValidate( signPass))
    {
        signpasserroe.textContent="Password must be at least 8 characters.";
    }
    else
    {
        signpasserroe.textContent="";
        valid--;
    }

    redBorder(document.getElementById("password"),signpasserroe.textContent);
    var signmailerror=document.getElementById("signMailError");
    if(!mailValidate(signEmail))
        signmailerror.textContent ="Please enter a valid email address.";
    else
    {
        signmailerror.textContent="";
        valid--;
    }
    redBorder(document.getElementById("email"),signmailerror.textContent)
    if(valid==0)
    {
        showCard(quoteSection);
        successAlert.style.display="block";
        
        var trueName="";
        for (let index = 0; index < signEmail.length; index++) {
            if(signEmail[index]=="@")break;
            trueName+=signEmail[index];
        }
        userName.textContent="Wlcome, "+trueName;
    }
});


//createMailError createPassError
createForm.addEventListener("submit",function(){ 
    event.preventDefault();
    var createMail=document.getElementById("createEmail").value,
    creatPasss=document.getElementById("createPassword").value,
    nameError=document.getElementById("name").value;
    var valid=3;
    var namererror=document.getElementById("nameError");
    if(nameError.length==0)
    {
        namererror.textContent="Please enter your name.";
    }
    else 
    {
        namererror.textContent="";
        valid--;
    }
    redBorder(document.getElementById("name"),namererror.textContent)

    var createpasserror=document.getElementById("createPassError");
    if(!passValidate(creatPasss))
    {
        createpasserror.textContent="Password must be at least 8 characters.";
    }
    else
    {
        createpasserror.textContent="";
        valid--;
    }
    redBorder(document.getElementById("createPassword"),createpasserror.textContent);

    var createmailerror=document.getElementById("createMailError");
    if(!mailValidate(createMail))
        {
            createmailerror.textContent ="Please enter a valid email address.";
        }
    else
    {
        createmailerror.textContent="";
        valid--;
    }
    redBorder(document.getElementById("createEmail"),createmailerror.textContent);
    if(valid==0)
    {
        showCard(quoteSection);
        successAlert.style.display="block";
        var inputName=document.getElementById("name");
        userName.textContent="Welcome, "+inputName.value;
    }
});

signOutBtn.addEventListener("click",function(){
    createForm.reset();
    signInForm.reset();
    showCard(signInSection);
});

//////////////////////////////////////////////////////////////////


////////////////////////////////////////////////////////////////////////////
const quotes=[
    {text: "The secret to getting ahead is getting started." , auther:"Mark Twain" },
    { text:"The only way to do great work is to love what you do." , auther:"Steve Jobs" },
    {text: "In the middle of difficulty lies opportunity." , auther:"Albert Einstein" },
    { text:"The future belongs to those who believe in the beauty of their dreams." , auther:"Eleanor Roosevelt" },
    { text:"It does not matter how slowly you go as long as you do not stop." ,auther: "Confucius" },
    { text:"Success is not final, failure is not fatal: It is the courage to continue that counts." ,auther: "Winston Churchill" },
    {text:"Start where you are. Use what you have. Do what you can." ,auther: "Arthur Ashe" },
    {text:"The only place success comes before work is in the dictionary" ,auther:"Vince Lombardi" },
    {text:"Make each day your masterpiece." , auther:"John Wooden" },
    { text:"Concentrate all your thoughts upon the work at hand.",auther:"Alexander Graham Bell" },
    {text: "You have to fight to reach your dream. You have to sacrifice and work hard for it.", auther:" Lionel Messi"},
    { text:"The best preparation for good work tomorrow is to do good work today.", auther:"Elbert Hubbard"},
    {text:"Concentrate all your thoughts upon the work in hand. The sun's rays do not burn until brought to a focus." , auther:"Alexander Graham Bell"},
    {text: "Well done is better than well said.", auther:"Benjamin Franklin"},
    {text: "The only way to do great work is to love what you do.", auther:" Steve Jobs"},
    {text: "There is no magic to achievement. It's really about hard work, choices, and persistence.", auther:"Michelle Obama"},
    {text: "Do what you can, with what you have, where you are.", auther:"Theodore Roosevelt"},
    {text:"Hard work beats talent when talent doesn't work hard." , auther:"Tim Notke"}
]
// console.log(quotes.length);
var newQuoteBtn=document.getElementById("new-quote-btn");
var quoteText=document.getElementById("quote-text"),
    quoteAuther=document.getElementById("author-text");
    quoteText.textContent=quotes[0].text;
    quoteAuther.textContent=quotes[0].auther;
newQuoteBtn.addEventListener("click",function(){
    var index=Math.floor(Math.random()*quotes.length);
    quoteText.textContent=quotes[index].text;
    quoteAuther.textContent=quotes[index].auther;
})

//////////////////////////////////////////////////////////////////////////////////

////////////////////////////////////////////////////////////////////////////
//..................................................................................
//bonus 1:
const x="5";
const stu={
    name:"ahmed",
    age:null,
    course:["c++","py"],
    grade:"a+",
    sayhi(){
        console.log("hi",stu.name)
    },
    name:"omar",
    gender:"male",
    x:x,
    address:{
        city:"cairo",
        cont:"egypt",
    }
}
console.log(stu.name);
console.log(stu.x);
stu.sayhi();

// when u write the key "name" again the second value will override the first one
//(there is no problem with x it will take the value of the "x" outside the object)
// the function sayhi() we can write this.name instead of stu.name cuz if the object name changed we have to thange it inside the function too.

//...................................................
// bonus 2 
function sum(...nums)
{
    var total=0;
    for (var index = 0; index < nums.length; index++) {
        total += nums[index];     
    }
    return total;
}

console.log(sum(1,5,5,8));
console.log(sum(1,5,5));
console.log(sum(1,5));