const response = {
    data: {
        id: 1,
        title: "Destructuring in JavaScript",
        author: {
            name: "Dev",
            email: "Dev@gmail.com",
        },
    },
};

function extractData({ data }) {
    const { title, author } = data;
    const { name: authorName, email: authorEmail } = author;

    console.log("tieu de:", title);
    console.log("ten tac gia:", authorName);
    console.log("email tac gia:", authorEmail);
}

// Gọi hàm với dữ liệu
extractData(response);
