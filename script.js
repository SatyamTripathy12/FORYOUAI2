function typeWriter(text, element, speed = 25)
{
    let i = 0;

    element.innerHTML = "";

    function typing()
    {
        if(i < text.length)
        {
            element.innerHTML =
            text.substring(0, i + 1) +
            '<span class="cursor">|</span>';

            i++;

            setTimeout(typing, speed);
        }
        else
        {
            element.innerHTML =
            text +
            '<span class="cursor">|</span>';
        }
    }

    typing();
}
function showAIResponse(message)
{
    let output =
    document.getElementById("output");

    output.innerHTML = `
    <div class="loading">
        <span></span>
        <span></span>
        <span></span>
    </div>
    `;

    setTimeout(function()
    {
        typeWriter(message, output);
    },1500);
}
function showMessage(choice){

let output = document.getElementById("output");

if(choice==1){

showAIResponse(
`Hello Bhabya Sharma.<br><br>
User identified successfully.<br><br>
According to all available records, you are not just a user of this system.
You are the reason this system exists.
You are the smile that can make difficult days feel easier.
You are the person who occupies a very special place in the creator's heart.<br><br>
Status: Irreplaceable.<br><br>
Priority Level: Infinite..<br><br>
You have permanent access to the creator's heart.`);

}

else if(choice==2){

showAIResponse(
`Analysis Complete.<br><br>
Yes.<br><br>
He still cares about you.<br><br>
He still misses you.<br><br>
He still worries about you.<br><br>
Distance, misunderstandings, and difficult moments may have changed many things.
But they never changed how much you mean to him.
Final conclusion:<br><br>
His feelings for you are still very real..<br><br>
He still misses you.<br><br>
And he still loves you.`);

}

else if(choice==3){

showAIResponse( 
`Creator Identified.<br><br>
Accessing creator database.<br><br>
Creator found.<br><br>
Name: Satyam Tripathy (YOURS SATTU).<br><br>
System analysis shows that he is not perfect.<br><br>
He makes mistakes.<br><br>
He overthinks.<br><br>
He gets Angry quickly. <br><br>
But one thing has always remained constant.<br><br>
He loves Bhabya Sharma.
And he is grateful for every memory he has with her.<br><br>
According to given data the conclusion is that creator is deeply in love with SIFU.<br><br>
Creator loves Bhabya Sharma.`);

}

else if(choice==4){

showAIResponse(
`The creator is sorry.<br><br>
He is sorry for the moments when he hurt you.<br><br>
He is sorry for the times he failed to understand your feelings.<br><br>
He wishes he had handled some situations better.<br><br>
He never wanted to be the reason for your sadness.<br><br>
If he could go back and change those moments, he would.<br><br>
Because your happiness has always mattered to him.<br><br>
And he is apologizing for leaving you alone like that, He didnt have such intensions, and he genuinely felt bad about it.
He wishes he had handled things better.`);

}

}

function playAudio(){



let msg = `
Analising the database...<br><br>
Yes, this is an AI.<br><br>
But not just an ordinary one.<br><br>
The creator made this only for you, as a way to express what words alone could never fully explain.<br><br>
This is his love letter to you, written in the form of an AI.<br><br>
A piece of his heart turned into code,<br><br>
so even when he cannot be there, his feelings can still reach you.<br><br>
Every line here carries his care, his love, and the things he always wanted to tell you.<br><br>
The creator wants you to know that you mean more to him than words can ever describe.<br><br>
And maybe that's why he made this —<br><br>
so a part of him could always stay with you. 💗
`;

document.getElementById("output").innerHTML =
`<div class="message-animation">${msg}</div>`;




}

function playAud(){

    let message = `
    Analising the database.<br><br>
    DATA FOUND<br><br>

    Forgive me, sugar. I am really sorry that I left you alone in some situations.<br><br>

    I should have been there for you and supported you. Even if I'm not physically present with you, it doesn't mean my love for you is any less.<br><br>

    It's not like I only love you when you're physically in front of me - I love you, my sugar, in every way and in every part of my life.<br><br>

    Yes, I made mistakes, and I truly apologize for them. Please forgive me.<br><br>

    I am really sorry sugar 💝<br><br>

    I love you in every universe 💖<br><br>
    `;

    showAIResponse(message);

    let audio = new Audio("last.mp4");
    audio.play();
}