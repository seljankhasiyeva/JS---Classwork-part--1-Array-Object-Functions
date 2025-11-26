let students = [
    {
        id: 1,
        name: "Nurane",
        surname: "Ismayilzade",
        age: 21,
        hobbies: ["music", "walking", "watchingfilm"],
        student: true,
        teacher: [
            { id: 1, name: "gurban" },
            { id: 2, name: "hajar" },
            { id: 3, name: "cavid" },
            { id: 4, name: "alisa" },
        ],
        loginDetail: { username: "nurana21", password: "nunu123" },
        gender: "girl",
        boyfriendGirlfriend: false,
        fail: false,
        avgPoint: 88,
        salaryAZN: 144,
    },
    {
        id: 2,
        name: "Gizilgul",
        surname: "Allahverdiyeva",
        age: 20,
        hobbies: ["book", "writing code"],
        student: true,
        teacher: [
            { id: 1, name: "gurban" },
            { id: 2, name: "hajar" },
            { id: 3, name: "babaxan" },
            { id: 4, name: "gulshen" },
        ],
        loginDetail: { username: "allahverdieva1", password: "salam123" },
        gender: "girl",
        boyfriendGirlfriend: true,
        fail: false,
        avgPoint: 70,
        salaryAZN: 100,
    },
    {
        id: 3,
        name: "Xanim",
        surname: "Nuriyeva",
        age: 21,
        hobbies: ["book", "music"],
        student: true,
        teacher: [
            { id: 1, name: "gurban" },
            { id: 2, name: "hajar" },
            { id: 3, name: "hikmet" },
            { id: 4, name: "gulsen" },
        ],
        loginDetail: { username: "xanim123", password: "salamBaku" },
        gender: "girl",
        boyfriendGirlfriend: false,
        fail: false,
        avgPoint: 80,
        salaryAZN: 145,
    },
    {
        id: 4,
        name: "Minaya",
        surname: "Binnetova",
        age: 21,
        hobbies: ["book", "gaming", "movie", "music"],
        student: true,
        teacher: [
            { id: 1, name: "gurban" },
            { id: 2, name: "hajar" },
            { id: 3, name: "anar" },
        ],
        loginDetail: { username: "binnetova", password: "hello123" },
        gender: "girl",
        boyfriendGirlfriend: false,
        fail: false,
        avgPoint: 90,
        salaryAZN: 142,
    },
    {
        id: 5,
        name: "Sabina",
        surname: "Hatamli",
        age: 21,
        hobbies: ["shopping", "listen to music"],
        student: true,
        teacher: [
            { id: 1, name: "gurban" },
            { id: 2, name: "hajar" },
            { id: 3, name: "Mirvari" },
        ],
        loginDetail: { username: "sebine123", password: "salam123" },
        gender: "girl",
        boyfriendGirlfriend: true,
        fail: false,
        avgPoint: 81,
        salaryAZN: 146,
    },

    {
        id: 6,
        name: "Ləman",
        surname: "Şamilova",
        age: 20,
        hobbies: [
            "watching movies",
            "reading books",
            "painting",
            " walking",
            " listen to music",
        ],
        student: true,
        teacher: [
            { id: 1, name: "gurban" },
            { id: 2, name: "hajar" },
        ],
        loginDetail: { username: "lemanshamilova", password: "salamBaku" },
        gender: "girl",
        boyfriendGirlfriend: false,
        fail: false,
        avgPoint: 85.8,
        salaryAZN: 145,
    },
    {
        id: 7,
        name: "Narmin",
        surname: "Musayeva",
        age: 21,
        hobbies: ["book", "gaming", "painting", "walking"],
        student: true,
        teacher: [
            { id: 1, name: "gurban" },
            { id: 2, name: "hajar" },
            { id: 3, name: "fidan" },
            { id: 4, name: "Irada" },
        ],
        loginDetail: {
            username: "narmin0",
            password: "narmin01",
        },
        gender: "girl",
        boyfriendGirlfriend: false,
        fail: false,
        avgPoint: 80,
        salaryAZN: 196,
    },

    {
        id: 8,
        name: "Fatima",
        surname: "Akhundzada",
        age: 20,
        hobbies: ["drawing", "sleeping"],
        student: true,
        teacher: [
            { id: 1, name: "gurban" },
            { id: 2, name: "hajar" },
            { id: 3, name: "Valida" },
        ],
        loginDetail: { username: "aynur123", password: "salamBaku" },
        gender: "girl",
        boyfriendGirlfriend: true,
        fail: false,
        avgPoint: 76,
        salaryAZN: 100,
    },
    {
        id: 9,
        name: "Elmir",
        surname: "Huseynov",
        age: 21,
        hobbies: ["book", "ice skating", "Tennis", "Karting"],
        student: true,
        teacher: [
            { id: 1, name: "Gurban" },
            { id: 2, name: "Hajar" },
            { id: 3, name: "Morad" },
            { id: 4, name: "Fikrat" },
        ],
        loginDetail: { username: "huseynovelmirr", password: "maxverstappen" },
        gender: "man",
        boyfriendGirlfriend: false,
        fail: true,
        avgPoint: 76,
        salaryAZN: 120,
    },
    {
        id: 10,
        name: "Fidan",
        surname: "Rehimli",
        age: 21,
        hobbies: ["book", "gaming"],
        student: true,
        teacher: [
            { id: 1, name: "gurban" },
            { id: 2, name: "hajar" },
            { id: 3, name: "Turan" },
        ],
        loginDetail: { username: "fidan123", password: "fidanrahimli" },
        gender: "girl",
        boyfriendGirlfriend: true,
        fail: true,
        avgPoint: 75,
        salaryAZN: 98,
    },
    {
        id: 11,
        name: "Aynur",
        surname: "Aynurova",
        age: 20,
        hobbies: ["book", "gaming"],
        student: true,
        teacher: [
            { id: 1, name: "gurban" },
            { id: 2, name: "hajar" },
        ],
        loginDetail: { username: "aynur123", password: "salamBaku" },
        gender: "girl",
        boyfriendGirlfriend: true,
        fail: true,
        avgPoint: 81,
        salaryAZN: 120,
    },

    {
        id: 12,
        name: "Elman",
        surname: "Muradov",
        age: 20,
        hobbies: [
            "book",
            "gaming",
            "sking",
            "wrestling",
            "swiming",
            "arguing about philosophy",
            "solving sudoku",
            "hiking",
            "walking",
        ],
        student: true,
        teacher: [
            { id: 1, name: "gurban" },
            { id: 2, name: "hajar" },
            { id: 3, name: "jale" },
            { id: 4, name: "akhmed" },
        ],
        loginDetail: { username: "elman17", password: "elman12345" },
        gender: "girl",
        boyfriendGirlfriend: false,
        fail: true,
        avgPoint: 76,
        salaryAZN: 100,
    },
];

//1. Bütün elementləri konsola yazın
function DisplayInfo(students) {
    console.log(students);
}

DisplayInfo(students)

//2. Bütün tələbələrin adlarını konsola yazın
function PrintNames(students) {
    students.forEach(element => {
        console.log(`Ad: ${element.name}`)
    });
}

PrintNames(students)

//3. Bütün tələbələrin adlarını və soyadlarını konsola yazın
function PrintFullNames(students) {
    students.forEach(element => {
        console.log(`Ad: ${element.name}, Soyad: ${element.surname}`)
    });
}

PrintFullNames(students)

//4. Kəsri olan tələbələrin ad və soyadını çapa verin
function FailedStudents(students) {
    students.forEach(element => {
        if (element.fail === true) {
            console.log(`Kesilen telebe: ${element.name}, ${element.surname}`)
        }
    })
}

FailedStudents(students)

//5. Ən çox hobbisi olan tələbənin ad və hobbilərini çapa verin
function NaxHobbiesCount(students) {
    maxHobbies = students[0];
    students.forEach(element => {
        if (element.hobbies.length > maxHobbies.length) {
            maxHobbies = element.hobbies.length
        }
    });
    return maxHobbies.name + " " + maxHobbies.hobbies
}
console.log(NaxHobbiesCount(students))

//6. Parolu ən uzun olan tələbənin username və adını çapa verin
function LongestPassword(students) {
    let longestPasswordStudent = students[0];
    students.forEach(element => {
        if (element.loginDetail.password.length > longestPasswordStudent.loginDetail.password.length) {
            longestPasswordStudent = element;
        }
    });
    console.log(`Parolu en uzun olan telebe: Ad: ${longestPasswordStudent.name}, Username: ${longestPasswordStudent.loginDetail.username}`);
}
LongestPassword(students)

//7. boyfriend-i olan tələbələrin adlarını və username-lərini çapa verin
function HasBoyfriend(students) {
    students.forEach(element => {
        if (element.boyfriendGirlfriend === true && element.gender === "girl") {
            console.log(`Boyfriendi olan telebe: Ad: ${element.name}, Username: ${element.loginDetail.username}`)
        }
    })
}
HasBoyfriend(students)

//8. yaşı 20 olan tələbələrin adlarını və müəllim adlarını çapa verin
function Age20Students(students) {
    students.forEach(element => {
        if (element.age === 20) {
            console.log(`Yashi 20 olan telebe: Ad: ${element.name}, Muellimler: ${element.teacher.map(t => t.name).join(", ")}`)
        }
    })
}
Age20Students(students)

//9. Bütün tələbələrə təqaüdlərinin dollar ilə görünməsini təmin edin
function ScholarshipInDollar(students) {
    students.forEach(element => {
        let salaryUSD = (element.salaryAZN * 0.59).toFixed(2);
        console.log(`Telebenin adi: ${element.name}, Teqaudesi (USD): $${salaryUSD}`);
    })
}
ScholarshipInDollar(students)

//10. Müəllimlərin baş hərflərini böyük hərflə yazın
function CapitalizeTeacherInitials(students) {
    students.forEach(element => {
        element.teacher.forEach(teacher => {
            teacher.name = teacher.name.charAt(0).toUpperCase() + teacher.name.slice(1);
        });
    });
}
CapitalizeTeacherInitials(students);

//11. Şifrəsində rəqəm olmayan tələbələri tapın
function StudentsWithoutDigitInPassword(students) {
    students.forEach(element => {
        if (element.loginDetail.password.search(/[0-9]/) === -1) {
            console.log(`Sifresinde reqem olmayan telebe: Ad: ${element.name}, Sifre: ${element.loginDetail.password}`)
        }
    })
}
StudentsWithoutDigitInPassword(students)

//12. Qızların arasında id-si 3 olan müəllimlərin adını deyin
function TeacherWithId3InGirls(students) {
    students.forEach(element => {
        if (element.gender === "girl") {
            element.teacher.forEach(teacher => {
                if (teacher.id === 3) {
                    console.log(`Qiz telebelerin arasinda id-si 3 olan muellim: ${teacher.name}`)
                }
            })
        }
    })
}
TeacherWithId3InGirls(students)

//13. Tələbələrin adlarını və müəllim saylarını çapa verin
function StudentsAndTeacherCount(students) {
    students.forEach(element => {
        console.log(`Telebenin adi: ${element.name}, Muellimlerin sayi: ${element.teacher.length}`)
    })
}
StudentsAndTeacherCount(students)

//14. Tələbələrin adlarını username və şifrələrindən ibarət yeni array yaradın
function CreateArrayOfNamesUsernamesAndPasswords(students) {
    let newArray = students.map(element => {
        return {
            name: element.name,
            username: element.loginDetail.username,
            password: element.loginDetail.password
        }
    });
    return newArray;
}
console.log(CreateArrayOfNamesUsernamesAndPasswords(students));

//15. Müəllimlərin adlarından sonra müəllim sözünü əlavə edin. String metod istifadə edin
function AppendTeacherWordToNames(students) {
    students.forEach(element => {
        element.teacher.forEach(teacher => {
            teacher.name = teacher.name.concat(" müəllim");
        });
    });
}
AppendTeacherWordToNames(students);

//16. Hamının şifrəsinin əvvəlinə 3 ədəd boşluq əlavə edin. String metod istifadə edin
function AddSpacesToPasswords(students) {
    students.forEach(element => {
        element.loginDetail.password = element.loginDetail.password.padStart(element.loginDetail.password.length + 3, ' ');
    });
}
AddSpacesToPasswords(students);

//17. Hamının şifrəsinin ilk 4 simvolu görsənsin yerdə qalanlar "*" ilə əvəz olunsun. String metod istifadə edin
function MaskPasswords(students) {
    students.forEach(element => {
        let password = element.loginDetail.password;
        if (password.length > 4) {
            let visiblePart = password.slice(0, 4);
            let maskedPart = '*'.repeat(password.length - 4);
            element.loginDetail.password = visiblePart + maskedPart;
        }
    });
}
MaskPasswords(students);

//18. Hamının soyadının uzunluğu adının uzunluğu qədər olsun. String metod istifadə edin
function AdjustSurnameLengths(students) {
    students.forEach(element => {
        let nameLength = element.name.length;
        element.surname = element.surname.padEnd(nameLength, '*');
    });
}
AdjustSurnameLengths(students);

//18. Bütün tələbələrin yaşlarının toplamı nə qədərdir
function TotalAgeOfStudents(students) {
    let totalAge = 0;
    students.forEach(element => {
        totalAge += element.age;
    });
    return totalAge;
}
console.log(`Telebelerin yaslarinin toplami: ${TotalAgeOfStudents(students)}`);

//19. Bütün tələbələrin cəmi bal ortalaması nə qədərdir
function TotalAvgPointOfStudents(students) {
    let totalAvgPoint = 0;
    students.forEach(element => {
        totalAvgPoint += element.avgPoint 
    });
    return (totalAvgPoint / students.length).toFixed(2);
}
console.log(`Telebelerin cemi bal ortalamasi: ${TotalAvgPointOfStudents(students)}`);

//20. "book" həvəsini olan tələbələrin siyahısını çap edin
function StudentsWithBookHobby(students) {
    students.forEach(element => {
        if (element.hobbies.includes("book")) {
            console.log(`Hobbesi book olan telebe: Ad: ${element.name}}`)
        }
    })
}
StudentsWithBookHobby(students)

//21. Tələbələrin yaş ortalaması nədir?
function AverageAgeOfStudents(students) {
    let totalAge = 0;
    students.forEach(element => {
        totalAge += element.age;
    });
    return (totalAge / students.length).toFixed(2);
}
console.log(`Telebelerin yas ortalamasi: ${AverageAgeOfStudents(students)}`);

//22. Hər bir tələbə üçün cinsiyət və yaşı göstərən bir obyekt yaradin
function CreateGenderAndAgeObjects(students) {
    return students.map(element => {
        return {
            age: element.age,
            gender: element.gender
        }
    });
}
const result = CreateGenderAndAgeObjects(students);
console.log(result)

//23. Bütün tələbələrin ad və soyadlarının uzunluqlarının cəmi hansıdır
function TotalLengthOfNamesAndSurnames(students) {
    let totalLength = 0;
    students.forEach(element => {
        totalLength += element.name.length + element.surname.length;
    });
    return totalLength;
}
console.log(`Telebelerin ad ve soyadlarinin uzunluqlarinin cemi: ${TotalLengthOfNamesAndSurnames(students)}`);

//24. Tələbələrin adlarını tərsinə çevirin.
function ReverseStudentNames(students) {
    students.forEach(element => {
        element.name = element.name.split('').reverse().join('');
    }
    );
}
ReverseStudentNames(students);

//25. "gamig" həvəsi olan tələbələrin array-ini yaradın
function StudentsWithGamingHobby(students) {
    return students.filter(element => element.hobbies.includes("gaming"));
}
const gamingStudents = StudentsWithGamingHobby(students);
console.log(gamingStudents);

//26. Bütün tələbələrin hobbiləri olan array yaradın?
function CreateArrayOfAllHobbies(students) {
    let allHobbies = [];
    students.forEach(element => {
        allHobbies = allHobbies.concat(element.hobbies);
    });
    return allHobbies;
}
const hobbiesArray = CreateArrayOfAllHobbies(students);
console.log(hobbiesArray);