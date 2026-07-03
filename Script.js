let img = [
    "https://static.toiimg.com/thumb/msid-94861266,width-748,height-499,resizemode=4,imgsize-191654/.jpg",

    "https://i.guim.co.uk/img/media/6c36faa8209eb3195c80f7ada81caa4892479b53/0_276_5000_3000/master/5000.jpg?width=1200&height=900&quality=85&auto=format&fit=crop&s=f0444f7c031eea8232c44c59ff568ffe",

    "https://www.poojn.in/wp-content/uploads/2025/02/Govindaraja-Temple-History-Architecture-and-Significance.jpeg.jpg",

    "https://media.architecturaldigest.com/photos/688242d540c3ccbdfe8d90b5/16:9/w_2560%2Cc_limit/GettyImages-636982952.jpg",

    "https://www.shivkhori.in/wp-content/uploads/2025/09/Kedarnath-Temple-1024x576.webp"
];

let image = document.querySelector(".slider img");

let currentIndex = 0;

function showImage(index) {
    image.src = img[index];
}

let nextBtn = document.querySelector(".next");

nextBtn.onclick = function () {
    currentIndex++;

    if (currentIndex >= img.length) {
        currentIndex = 0;
    }
    
    showImage(currentIndex);
};

let prevBtn = document.querySelector(".prev");

prevBtn.onclick = function () {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = img.length - 1;
    }

    showImage(currentIndex);
};