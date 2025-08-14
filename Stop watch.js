let startcount = 0;
        let intervalid;

        const countelement = document.getElementById("countdown");
        const resetvalue = document.getElementById("resetvalue");

        const starttimer = () => {
            interval_id = setInterval(() => {
                countelement.innerText = startcount++;
            }, 1000);
        }

        const stoptimer = () => {
            gettimer();
            clearInterval(interval_id);
        }

        const resettimer = () => {
            startcount = 0;
            countelement.innerText = startcount;
            clearInterval(interval_id);
        }

        const gettimer = () => {
            let newele = document.createElement("p");
            newele.innerText = `The  Stop time is ${startcount - 1}`;
            resetvalue.append(newele);
        }

        const cleartime = () => {
            resetvalue.innerHTML = '';
        }

        document.getElementById("start").addEventListener("click", starttimer);
        document.getElementById("reset").addEventListener("click", resettimer);
        document.getElementById("stop").addEventListener("click", stoptimer);
        document.getElementById("gettime").addEventListener("click", gettimer);
        document.getElementById("clear").addEventListener("click", cleartime);