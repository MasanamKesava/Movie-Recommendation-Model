
        // Movie recommendations based on genre with budget and box office details
        const movieRecommendations = {
            action: [
                { title: "Mad Max: Fury Road", year: 2015, image: "https://www.themoviedb.org/t/p/original/vl5661icxjzGLNjYE1sJz2Iiz47.jpg", budget: 150000000, boxOffice: 378858340 },
                { title: "John Wick", year: 2014, image: "https://th.bing.com/th/id/OIP.SuGSSSU1FeVmYXO9tcZF6QHaKe?w=208&h=295&c=7&r=0&o=5&dpr=1.3&pid=1.7", budget: 20000000, boxOffice: 88606861 },
                { title: "Die Hard", year: 1988, image: "https://image.tmdb.org/t/p/original/aJCpHDC6RoGz7d1Fzayl019xnxX.jpg", budget: 28000000, boxOffice: 141599500 }
            ],
            comedy: [
                { title: "Superbad", year: 2007, image: "https://image.tmdb.org/t/p/original/gqHRD8qNSM2dw3AEeDw2VrJsyiO.jpg", budget: 20000000, boxOffice: 169872716 },
                { title: "Step Brothers", year: 2008, image: "https://th.bing.com/th/id/OIP.VSyAtlrurLHxoZ-0T_Kc3AHaLH?rs=1&pid=ImgDetMain", budget: 65000000, boxOffice: 128107097 },
                { title: "The Hangover", year: 2009, image: "https://th.bing.com/th/id/OIP.Rt7dy6EVY4xT6wngC0jFLwHaLH?w=115&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7", budget: 35000000, boxOffice: 467483242 }
            ],
            drama: [
                { title: "Forrest Gump", year: 1994, image: "https://th.bing.com/th/id/OIP.4BQ14VKbOgT7NdoJ50ttUwHaK9?w=116&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7", budget: 55000000, boxOffice: 678226054 },
                { title: "The Shawshank Redemption", year: 1994, image: "https://th.bing.com/th/id/OIF.8NF360cSqxOPcJoM6O1caQ?w=144&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7", budget: 25000000, boxOffice: 586292 },
                { title: "Gladiator", year: 2000, image: "https://th.bing.com/th/id/OIP.ThbZ5VGLQxqEzmpaQcmkegHaLH?w=208&h=305&c=7&r=0&o=5&dpr=1.3&pid=1.7", budget: 103000000, boxOffice: 460000000 }
            ],
            horror: [
                { title: "The Conjuring", year: 2013, image: "https://th.bing.com/th/id/OIP.Rq2cW-KPqmvVo3FBDkU0PAHaLH?w=129&h=192&c=7&r=0&o=5&dpr=1.3&pid=1.7", budget: 20000000, boxOffice: 319494638 },
                { title: "Get Out", year: 2017, image: "https://th.bing.com/th/id/OIP.UqB7SvY89HsRVL0QvtpEDgHaK9?w=116&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7", budget: 4500000, boxOffice: 25540000 },
                { title: "A Nightmare on Elm Street", year: 1984, image: "https://th.bing.com/th/id/OIP.0Yxti4Xw-iy7eaELsybw-QHaJ4?w=208&h=277&c=7&r=0&o=5&dpr=1.3&pid=1.7", budget: 1800000, boxOffice: 25720000 }
            ],
            scifi: [
                { title: "Inception", year: 2010, image: "https://th.bing.com/th/id/OIP.3Zgn-7AZnNIGlHOdVMNG2AHaK-?w=115&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7", budget: 160000000, boxOffice: 829895144 },
                { title: "Interstellar", year: 2014, image: "https://th.bing.com/th/id/OIP.uiaj_IMaC7h3NoieAhcmVwHaLG?w=123&h=185&c=7&r=0&o=5&dpr=1.3&pid=1.7", budget: 165000000, boxOffice: 677471339 },
                { title: "The Matrix", year: 1999, image: "https://th.bing.com/th/id/OIP.gjF_px0_PyPzmI2fButiWAHaLH?w=121&h=181&c=7&r=0&o=5&dpr=1.3&pid=1.7", budget: 63000000, boxOffice: 463517383 }
            ]
        };

        // Function to display recommendations based on selected genre
        function showRecommendations() {
            const genre = document.getElementById('genreDropdown').value;
            const movieList = document.getElementById('movieList');

            // Clear previous movie list
            movieList.innerHTML = '';

            // Get recommended movies for the selected genre
            const recommendedMovies = movieRecommendations[genre];

            // Display movies with details
            recommendedMovies.forEach(movie => {
                const movieCard = `
                    <div class="movie-card">
                        <img src="${movie.image}" alt="${movie.title}">
                        <h3>${movie.title}</h3>
                        <div class="movie-details">
                            <p>Year: ${movie.year}</p>
                            <p>Budget: $${movie.budget.toLocaleString()}</p>
                            <p>Box Office: $${movie.boxOffice.toLocaleString()}</p>
                        </div>
                    </div>
                `;
                movieList.innerHTML += movieCard;
            });
        }
