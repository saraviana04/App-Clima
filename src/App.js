import React, { useState } from 'react';
import './App.css';

// Importando as imagens de fundo da pasta src/backgrounds
import sunnyImage from './backgrounds/sunny.jpg';
import cloudyImage from './backgrounds/cloudy.jpg';
import rainyImage from './backgrounds/rainy.jpg';
import snowyImage from './backgrounds/snowy.jpg';
import stormyImage from './backgrounds/stormy.jpg';

const WEATHER_CODE_MAP = {
    clear: { image: sunnyImage, label: 'Ensolarado' },
    clouds: { image: cloudyImage, label: 'Nublado' },
    rain: { image: rainyImage, label: 'Chuvoso' },
    drizzle: { image: rainyImage, label: 'Garoa' },
    snow: { image: snowyImage, label: 'Nevando' },
    storm: { image: stormyImage, label: 'Tempestade' },
    fog: { image: cloudyImage, label: 'Neblina' }
};

const getWeatherFromCode = (code) => {
    if (code === 0) return WEATHER_CODE_MAP.clear;
    if (code >= 1 && code <= 3) return WEATHER_CODE_MAP.clouds;
    if (code === 45 || code === 48) return WEATHER_CODE_MAP.fog;
    if (code >= 51 && code <= 57) return WEATHER_CODE_MAP.drizzle;
    if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return WEATHER_CODE_MAP.rain;
    if ((code >= 71 && code <= 77) || (code >= 85 && code <= 86)) return WEATHER_CODE_MAP.snow;
    if (code >= 95 && code <= 99) return WEATHER_CODE_MAP.storm;
    return { image: '', label: 'Clima desconhecido' };
};

function App() {
    const [city, setCity] = useState('');
    const [weather, setWeather] = useState(null);
    const [backgroundImage, setBackgroundImage] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [hasSearched, setHasSearched] = useState(false);

    const handleKeyDown = (event) => {
        if (event.key === 'Enter') {
            getWeather();
        }
    };

    const getWeather = async () => {
        if (!city.trim()) {
            setError('Digite o nome de uma cidade.');
            return;
        }

        try {
            setHasSearched(true);
            setLoading(true);
            setError('');
            setWeather(null);

            const geoResponse = await fetch(
                `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
                    city.trim()
                )}&count=1&language=pt&format=json`
            );
            const geoData = await geoResponse.json();

            if (!geoResponse.ok || !geoData?.results?.length) {
                setError('Cidade não encontrada. Tente outro nome.');
                return;
            }

            const location = geoData.results[0];

            const weatherResponse = await fetch(
                `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,apparent_temperature,weather_code&timezone=auto`
            );
            const weatherData = await weatherResponse.json();

            if (!weatherResponse.ok || !weatherData?.current) {
                const message = weatherData?.reason
                    ? weatherData.reason
                    : 'Não foi possível buscar o clima.';
                setError(message);
                return;
            }

            const mapped = getWeatherFromCode(weatherData.current.weather_code);
            setBackgroundImage(mapped.image || '');

            setWeather({
                name: location.name,
                region: location.admin1,
                country: location.country,
                temperature: weatherData.current.temperature_2m,
                feelsLike: weatherData.current.apparent_temperature,
                label: mapped.label
            });
        } catch (error) {
            console.error('Erro ao obter dados do clima:', error);
            setError('Erro ao obter dados do clima. Tente novamente.');
        } finally {
            setLoading(false);
        }
    };

    const handleReset = () => {
        setCity('');
        setWeather(null);
        setBackgroundImage('');
        setError('');
        setLoading(false);
        setHasSearched(false);
    };

    return (
        <div
            className={`app ${backgroundImage ? 'has-image' : ''}`}
            style={{
                backgroundImage: backgroundImage ? `url(${backgroundImage})` : 'none',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
            }}
        >
            <div className="app__overlay" aria-hidden="true" />
            <main className="card">
                <header className="header">
                    <span className="eyebrow">Clima agora</span>
                    <h1 className="title">Aplicativo do Clima</h1>
                    <p className="subtitle">
                        Descubra temperatura, sensacao termica e condicao atual em segundos.
                    </p>
                </header>

                <div className="search">
                    <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Digite a cidade"
                        aria-label="Digite a cidade"
                        onKeyDown={handleKeyDown}
                    />
                    <div className="actions">
                        <button onClick={getWeather} disabled={loading}>
                            {loading ? 'Buscando...' : 'Obter Clima'}
                        </button>
                        {hasSearched && (
                            <button
                                type="button"
                                className="button-secondary"
                                onClick={handleReset}
                                disabled={loading}
                            >
                                Nova busca
                            </button>
                        )}
                    </div>
                </div>

                <p className="helper">Dica: pressione Enter para pesquisar.</p>

                {error && <p className="status error">{error}</p>}

                {!weather && !error && !loading && (
                    <div className="empty">
                        <p>Pronto para pesquisar. Experimente: Belem, Manaus, Recife.</p>
                    </div>
                )}

                {weather && !error && (
                    <div className="result">
                        <h2 className="result__city">
                            {weather.name}
                            {weather.region ? `, ${weather.region}` : ''} - {weather.country}
                        </h2>
                        <p className="result__label">{weather.label}</p>
                        <p className="result__temp">{Math.round(weather.temperature)}°C</p>
                        <p className="muted">Sensacao: {Math.round(weather.feelsLike)}°C</p>
                    </div>
                )}
            </main>
            <footer className="footer">Dados: Open-Meteo</footer>
        </div>
    );
}

export default App;
