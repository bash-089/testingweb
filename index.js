const navbtn1 = document.querySelector("#navbtn1");
        const blurback = document.querySelector("#blurback");
        const menuback1 = document.querySelector("#menuback1");
        const nav1 = document.querySelector("#nav1");

        let a = 34;

        // function onover(){
        //     blurback.style.display = "flex";
        // }
        navbtn1.addEventListener("mouseover", () => {
            blurback.style.display = "flex";
            menuback1.style.display = "block";
            menuback1.style.height = "364px";

            // console.log(a);
        });

        menuback1.addEventListener("mouseover", () => {
            blurback.style.display = "flex";
            menuback1.style.display = "block";
            menuback1.style.height = "364px";

            // console.log(a);
        });

        menuback1.addEventListener("click", () => {
            blurback.style.display = "flex";
            menuback1.style.display = "block";
            menuback1.style.height = "364px";

            // console.log(a);
        });




        blurback.addEventListener("mouseout", () => {
            blurback.style.display = "none";
            menuback1.style.display = "none";
            menuback1.style.height = "0px";
        });

        // nav1.addEventListener("")


        //for horizontal scrolling 

        const phasebtn1 = document.querySelector("#phasebtn1");
        const phasebtn2 = document.querySelector("#phasebtn2");
        const phasebtn3 = document.querySelector("#phasebtn3");
        const phasebtn4 = document.querySelector("#phasebtn4");
        const phasebtn5 = document.querySelector("#phasebtn5");
        const phase1scroll = document.querySelector("#phase1scroll");
        const phasetextid1 = document.querySelector("#phasetextid1");
        const phasetextid2 = document.querySelector("#phasetextid2");
        const phasetextid3 = document.querySelector("#phasetextid3");


        phasebtn1.addEventListener("click", () => {
            phase1scroll.style.transform = "translatex(0px)";
            phasebtn1.style.border = "1px solid white";
            phasebtn2.style.border = "none";
            phasebtn3.style.border = "none";
            phasebtn4.style.border = "none";
            phasebtn5.style.border = "none";
            // phasetextid1.style.display = "inline";

        })

        phasebtn2.addEventListener("click", () => {
            phase1scroll.style.transform = "translatex(-1260px)";
            phasebtn1.style.border = "none";
            phasebtn2.style.border = "1px solid white";
            phasebtn3.style.border = "none";
            phasebtn4.style.border = "none";
            phasebtn5.style.border = "none";
            // phasetextid2.style.display = "inline";


        })

        phasebtn3.addEventListener("click", () => {
            phase1scroll.style.transform = "translatex(-2528px)";
            phasebtn1.style.border = "none";
            phasebtn2.style.border = "none";
            phasebtn3.style.border = "1px solid white";
            phasebtn4.style.border = "none";
            phasebtn5.style.border = "none";
            // phasetextid3.style.display = "inline";


        })

        phasebtn4.addEventListener("click", () => {
            phase1scroll.style.transform = "translatex(-3798px)";
            phasebtn1.style.border = "none";
            phasebtn2.style.border = "none";
            phasebtn3.style.border = "none";
            phasebtn4.style.border = "1px solid white";
            phasebtn5.style.border = "none";


        })

        phasebtn5.addEventListener("click", () => {
            phase1scroll.style.transform = "translatex(-5058px)";
            phasebtn1.style.border = "none";
            phasebtn2.style.border = "none";
            phasebtn3.style.border = "none";
            phasebtn4.style.border = "none";
            phasebtn5.style.border = "1px solid white";


        })


        // const phasebtnshowA1 = document.querySelector("#phasebtnshowA1");
        // const phasetextbtnid = document.querySelector("#phasetextbtnid");

        // phasebtnshowA1.addEventListener("mouseover",()=>{
        //     phasetextbtnid.style.scale = "1";
        // });

        // phasebtnshowA1.addEventListener("mouseout",()=>{
        //     phasetextbtnid.style.scale = "0";
        // });

        const phase2centeritems = document.querySelector(".phase2centeritems");
        const rightbtn = document.querySelector(".rightbtn");
        const leftbtn = document.querySelector(".leftbtn");
        // let scroll = "apple";
        let translateXValue = 0;


        function forlftrgt(btn) {

            if (btn == "right") {

                if (translateXValue == 0) {
                    translateXValue = -283;
                    phase2centeritems.style.transform = `translateX(${translateXValue}px)`;

                } else if (translateXValue == -283) {
                    translateXValue = -545;
                    phase2centeritems.style.transform = `translateX(${translateXValue}px)`;

                } else if (translateXValue == -545) {
                    translateXValue = -807;
                    phase2centeritems.style.transform = `translateX(${translateXValue}px)`;

                } else if (translateXValue == -807) {
                    translateXValue = -1069;
                    phase2centeritems.style.transform = `translateX(${translateXValue}px)`;

                } else if (translateXValue == -1069) {
                    translateXValue = -1331;
                    phase2centeritems.style.transform = `translateX(${translateXValue}px)`;

                } else if (translateXValue == -1331) {
                    translateXValue = -1593;
                    phase2centeritems.style.transform = `translateX(${translateXValue}px)`;

                } else if (translateXValue == -1593) {
                    translateXValue = 0;
                    phase2centeritems.style.transform = `translateX(${translateXValue}px)`;

                } else {
                    translateXValue = 0;
                    phase2centeritems.style.transform = `translateX(${translateXValue}px)`;

                }

            }
            else {
                if (translateXValue == -283) {
                    translateXValue = 0;
                    phase2centeritems.style.transform = `translateX(${translateXValue}px)`;
                }
                else if (translateXValue == -545) {
                    translateXValue = -283;
                    phase2centeritems.style.transform = `translateX(${translateXValue}px)`;
                }
                else if (translateXValue == -807) {
                    translateXValue = -545;
                    phase2centeritems.style.transform = `translateX(${translateXValue}px)`;
                }
                else if (translateXValue == -1069) {
                    translateXValue = -807;
                    phase2centeritems.style.transform = `translateX(${translateXValue}px)`;
                }
                else if (translateXValue == -1331) {
                    translateXValue = -1069;
                    phase2centeritems.style.transform = `translateX(${translateXValue}px)`;
                }
                else if (translateXValue == -1593) {
                    translateXValue = -1331;
                    phase2centeritems.style.transform = `translateX(${translateXValue}px)`;
                }
                else if (translateXValue == 0) {
                    translateXValue = 0;
                    phase2centeritems.style.transform = `translateX(${translateXValue}px)`;
                }
                else {
                    translateXValue = 0;
                    phase2centeritems.style.transform = `translateX(${translateXValue}px)`;
                }
            }
        }

        rightbtn.addEventListener("click", () => {
            let btn = "right";
            forlftrgt(btn);
        })

        leftbtn.addEventListener("click", () => {
            let btn = "left";
            forlftrgt(btn);
        })

        //for watch ultra

        const clr1 = document.querySelector("#clr1");
        const clr2 = document.querySelector("#clr2");
        const clr3 = document.querySelector("#clr3");
        const wimg1 = document.querySelector("#wimg1");
        const wimg2 = document.querySelector("#wimg2");
        const wimg3 = document.querySelector("#wimg3");
        const phase2pdclrspan = document.querySelector(".phase2pdclrspan");
        const colorplates12 = document.querySelector(".colorplates12");

        clr1.addEventListener("click", () => {
            wimg1.style.display = "block";
            wimg2.style.display = "none";
            wimg3.style.display = "none";
            phase2pdclrspan.innerHTML = "Titanium Gray";

        });

        clr2.addEventListener("click", () => {
            wimg1.style.display = "none";
            wimg2.style.display = "none";
            wimg3.style.display = "block";
            phase2pdclrspan.innerHTML = "Titanium Silver";
        });

        clr3.addEventListener("click", () => {
            wimg1.style.display = "none";
            wimg2.style.display = "block";
            wimg3.style.display = "none";
            phase2pdclrspan.innerHTML = "Titanium White";
        });

        //for buds3

        const clra1 = document.querySelector("#clra1");
        const clra2 = document.querySelector("#clra2");
        const wimga1 = document.querySelector("#wimga1");
        const wimga2 = document.querySelector("#wimga2");
        const texta1 = document.querySelector("#texta1");

        clra1.addEventListener("click", () => {
            wimga1.style.display = "block";
            wimga2.style.display = "none";
            texta1.innerHTML = "Silver";
        });

        clra2.addEventListener("click", () => {
            wimga1.style.display = "none";
            wimga2.style.display = "block";
            texta1.innerHTML = "White";
        })

        //for watch

        const clrb1 = document.querySelector("#clrb1");
        const clrb2 = document.querySelector("#clrb2");
        const wimgb1 = document.querySelector("#wimgb1");
        const wimgb2 = document.querySelector("#wimgb2");
        const textb1 = document.querySelector("#textb1");

        clrb1.addEventListener("click", () => {
            wimgb1.style.display = "block";
            wimgb2.style.display = "none";
            textb1.innerHTML = "Green";
        });

        clrb2.addEventListener("click", () => {
            wimgb1.style.display = "none";
            wimgb2.style.display = "block";
            textb1.innerHTML = "Silver";
        });

        //for galaxy s23 fe

        const wimgd1 = document.querySelector("#wimgd1");
        const wimgd2 = document.querySelector("#wimgd2");
        const wimgd3 = document.querySelector("#wimgd3");
        const wimgd4 = document.querySelector("#wimgd4");
        const textd1 = document.querySelector("#textd1");
        const clrd1 = document.querySelector("#clrd1");
        const clrd2 = document.querySelector("#clrd2");
        const clrd3 = document.querySelector("#clrd3");
        const clrd4 = document.querySelector("#clrd4");

        clrd1.addEventListener("click", () => {
            wimgd1.style.display = "block";
            wimgd2.style.display = "none";
            wimgd3.style.display = "none";
            wimgd4.style.display = "none";
            textd1.innerHTML = "Mint";
        })

        clrd2.addEventListener("click", () => {
            wimgd1.style.display = "none";
            wimgd2.style.display = "block";
            wimgd3.style.display = "none";
            wimgd4.style.display = "none";
            textd1.innerHTML = "Purple";
        })

        clrd3.addEventListener("click", () => {
            wimgd1.style.display = "none";
            wimgd2.style.display = "none";
            wimgd3.style.display = "block";
            wimgd4.style.display = "none";
            textd1.innerHTML = "Graphite";

        })

        clrd4.addEventListener("click", () => {
            wimgd1.style.display = "none";
            wimgd2.style.display = "none";
            wimgd3.style.display = "none";
            wimgd4.style.display = "block";
            textd1.innerHTML = "Gold";
        })

        const sizebtn1 = document.querySelector("#sizebtn1");
        const sizebtn2 = document.querySelector("#sizebtn2");
        const priceedit = document.querySelector("#priceedit");

        sizebtn1.addEventListener("click", () => {
            sizebtn1.style.border = "1px solid black";
            sizebtn2.style.border = "none";
            priceedit.innerHTML = "₹ 54999.00";
        })

        sizebtn2.addEventListener("click", () => {
            sizebtn1.style.border = "none";
            sizebtn2.style.border = "1px solid black";
            priceedit.innerHTML = "₹ 59999.00";

        })

        // for galaxy buds fe

        const wimge1 = document.querySelector("#wimge1");
        const wimge2 = document.querySelector("#wimge2");
        const clre1 = document.querySelector("#clre1");
        const clre2 = document.querySelector("#clre2");
        const texte1 = document.querySelector("#texte1");

        clre1.addEventListener("click", () => {
            wimge1.style.display = "block";
            wimge2.style.display = "none";
            texte1.innerHTML = "Graphite";

        })

        clre2.addEventListener("click", () => {
            wimge1.style.display = "none";
            wimge2.style.display = "block";
            texte1.innerHTML = "Mystic White";

        })

        //for phase 3 scrolling

        const phase3btn1 = document.querySelector("#phase3btn1");
        const phase3btn2 = document.querySelector("#phase3btn2");
        const phase3btn3 = document.querySelector("#phase3btn3");
        const phase3btn4 = document.querySelector("#phase3btn4");
        const phase3scroll = document.querySelector(".phase3scroll");

        phase3btn1.addEventListener("click", () => {
            phase3scroll.style.transform = "translateX(0px)";
        })

        phase3btn2.addEventListener("click", () => {
            phase3scroll.style.transform = "translateX(-1411px)";
        })

        phase3btn3.addEventListener("click", () => {
            phase3scroll.style.transform = "translateX(-2822px)";
        })

        phase3btn4.addEventListener("click", () => {
            phase3scroll.style.transform = "translateX(-4233px)";
        })


        //for phase3 box video

        const phase3box1 = document.querySelector("#phase3box1");
        const phase3searchidden = document.querySelector("#phase3searchidden")
        const phase3box2 = document.querySelector("#phase3box2")
        const phase3videoprod = document.querySelector(".phase3videoprod");
        const phase3exploretvbox = document.querySelector(".phase3exploretvbox");
        const phase3exploretvboxtext = document.querySelector(".phase3exploretvboxtext");

        phase3box1.addEventListener("mouseover", () => {
            phase3box1.style.width = "1222px";
            phase3box1.style.height = "542px";
            //phase3box1.style.position = "absolute";
            phase3box2.style.display = "none"
            phase3searchidden.style.display = "none"
            phase3videoprod.style.transform = "translateX(0px)"
            phase3exploretvbox.style.display = "none";
            phase3exploretvbox.style.transition = "2s all ease";
            phase3exploretvboxtext.style.transform = "translateY(-262px)"
        })

        phase3box1.addEventListener("mouseout", () => {
            phase3box1.style.width = "417px";
            phase3box1.style.height = "397px";
            //phase3box1.style.position = "relative";
            phase3box2.style.display = "block"
            phase3searchidden.style.display = "block"
            phase3videoprod.style.transform = "translateX(1003px)"
            phase3exploretvbox.style.display = "flex";
            phase3exploretvbox.style.transition = "2s all ease";
            phase3exploretvboxtext.style.transform = "translateY(0px)";
        })

        // cross for video to resize the video div

        const phase3cross = document.querySelector("#phase3cross");

        phase3cross.addEventListener("click", () => {
            phase3box1.style.width = "417px";
            phase3box1.style.height = "397px";
            console.log("hello world");
        })


        //to change phase3 images
        const images = [
            "https://i.postimg.cc/3Nf8Tm9Z/Untitled-36.png",
            "https://i.postimg.cc/VN9zN3Dv/in-oled-s90d-496718-qa77s90daelxl-541254651.png",
            "https://i.postimg.cc/tT5RBLxw/in-oled-s90d-496718-qa77s90daelxl-541254652.png",
            "https://i.postimg.cc/rs11ZyJc/in-oled-s90d-496718-qa77s90daelxl-541254649.png",
            "https://i.postimg.cc/gJPrSVBX/in-oled-s90d-qa77s90daelxl-542608168.jpg",
            "https://i.postimg.cc/V61LBYdX/in-oled-s90d-qa77s90daelxl-542922227.png"
        ];

        let currentIndex = 0;
        let intervalId;

        // Function to change the image
        function showNextImage() {
            const imgElement = document.getElementById('phase3imgblock0');
            imgElement.src = images[currentIndex];
            imgElement.style.display = 'block';

            // Update the index to the next image
            currentIndex = (currentIndex + 1) % images.length;
        }

        // Function to start the slideshow
        function startSlideshow() {
            // Show the first image immediately
            showNextImage();
            // Start the interval to change images every 0.5 seconds
            intervalId = setInterval(showNextImage, 400);
        }

        // Function to stop the slideshow
        function stopSlideshow() {
            clearInterval(intervalId);
        }

        // Add event listeners to the button
        const btn = document.querySelector(".phase3imgdiv2");
        const phase3tvimage = document.querySelector(".phase3tvimage");
        btn.addEventListener('mouseover', startSlideshow);
        btn.addEventListener('mouseout', stopSlideshow);

        
        
        //for mouse tracker
        const hoverArea = document.querySelector('.phase3boxes1');
        const glow = document.getElementById('glow');

        hoverArea.addEventListener('mousemove', function (e) {
            const rect = hoverArea.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            glow.style.left = `${x - glow.clientWidth / 2}px`;
            glow.style.top = `${y - glow.clientHeight / 2}px`;
            glow.style.opacity = 1; // Make the glow visible
        });

        hoverArea.addEventListener('mouseleave', function () {
            glow.style.opacity = 0; // Hide the glow when not hovering
        });

        //phase3 img hover

        const gridelem = document.querySelectorAll(".gridelem");
        const phase3bckimg = document.querySelectorAll(".phase3bckimg");
        
        
        for(let i=0;i<gridelem.length;i++){
            gridelem[i].addEventListener("mouseover",()=>{
                phase3bckimg[i].style.filter = "brightness(30%)";
                phase3bckimg[i].style.scale = "1.10";
            })
    
            gridelem[i].addEventListener("mouseout",()=>{
                phase3bckimg[i].style.filter = "brightness(0%)";
                phase3bckimg[i].style.scale = "1";
            })
            
    
        }
        
        
        
        
        
        
        // const phase3imgdiv2 = document.querySelector(".phase3imgdiv2");
        // const phase3imgblock0 = document.querySelector("#phase3imgblock0");
        // const phase3imgblock1 = document.querySelector("#phase3imgblock1");
        // const phase3imgblock2 = document.querySelector("#phase3imgblock2");
        // const phase3imgblock3 = document.querySelector("#phase3imgblock3");
        // const phase3imgblock4 = document.querySelector("#phase3imgblock4");
        // const phase3imgblock5 = document.querySelector("#phase3imgblock5");
        // const phase3imgblock6 = document.querySelector("#phase3imgblock6");
        // let img = 1;

        // phase3imgdiv2.addEventListener("mouseover", () => {
        //     if (img == 1) {
        //             phase3imgblock0.style.display = "block";
        //             phase3imgblock1.style.display = "none";
        //             phase3imgblock2.style.display = "none";
        //             phase3imgblock3.style.display = "none";
        //             phase3imgblock4.style.display = "none";
        //             phase3imgblock5.style.display = "none";
        //             phase3imgblock6.style.display = "none";
                    
        //             img = 2;
        //             console.log(img);
        //         }
        //         else if (img == 2) {
        //             phase3imgblock0.style.display = "none";
        //             phase3imgblock1.style.display = "block";
        //             phase3imgblock2.style.display = "none";
        //             phase3imgblock3.style.display = "none";
        //             phase3imgblock4.style.display = "none";
        //             phase3imgblock5.style.display = "none";
        //             phase3imgblock6.style.display = "none";
        //             img = 3;
        //             console.log(img);

        //         }
        //         else if (img == 3) {
        //             phase3imgblock0.style.display = "none";
        //             phase3imgblock1.style.display = "none";
        //             phase3imgblock2.style.display = "block";
        //             phase3imgblock3.style.display = "none";
        //             phase3imgblock4.style.display = "none";
        //             phase3imgblock5.style.display = "none";
        //             phase3imgblock6.style.display = "none";
        //             img = 4;
        //             console.log(img);
        //         }
        //         else if (img == 4) {
        //             phase3imgblock0.style.display = "none";
        //             phase3imgblock1.style.display = "none";
        //             phase3imgblock2.style.display = "none";
        //             phase3imgblock3.style.display = "block";
        //             phase3imgblock4.style.display = "none";
        //             phase3imgblock5.style.display = "none";
        //             phase3imgblock6.style.display = "none";
        //             img = 5;
        //             console.log(img);
        //         }
        //         else if (img == 5) {
        //             phase3imgblock0.style.display = "none";
        //             phase3imgblock1.style.display = "none";
        //             phase3imgblock2.style.display = "none";
        //             phase3imgblock3.style.display = "none";
        //             phase3imgblock4.style.display = "block";
        //             phase3imgblock5.style.display = "none";
        //             phase3imgblock6.style.display = "none";
        //             img = 6;
        //             console.log(img);
        //         }
        //         else if (img == 6) {
        //             phase3imgblock0.style.display = "none";
        //             phase3imgblock1.style.display = "none";
        //             phase3imgblock2.style.display = "none";
        //             phase3imgblock3.style.display = "none";
        //             phase3imgblock4.style.display = "none";
        //             phase3imgblock5.style.display = "block";
        //             phase3imgblock6.style.display = "none";
        //             img = 7;
        //             console.log(img);
        //         }
        //         else if (img == 7) {
        //             phase3imgblock0.style.display = "none";
        //             phase3imgblock1.style.display = "none";
        //             phase3imgblock2.style.display = "none";
        //             phase3imgblock3.style.display = "none";
        //             phase3imgblock4.style.display = "none";
        //             phase3imgblock5.style.display = "none";
        //             phase3imgblock6.style.display = "block";
        //             img = 1;
        //             console.log(img);
        //         }
        //         else {
        //             phase3imgblock0.style.display = "block";
        //             phase3imgblock1.style.display = "none";
        //             phase3imgblock2.style.display = "none";
        //             phase3imgblock3.style.display = "none";
        //             phase3imgblock4.style.display = "none";
        //             phase3imgblock5.style.display = "none";
        //             phase3imgblock6.style.display = "none";
        //             img = 1;
        //             console.log(img);
        //         }

        // });


