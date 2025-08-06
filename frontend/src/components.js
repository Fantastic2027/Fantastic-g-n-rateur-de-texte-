import React, { useState } from "react";

// Logo component with stylized text effect
const Logo = () => (
  <div className="logo-container">
    <div className="logo-icon">📝</div>
    <div className="logo-text">fantastic</div>
  </div>
);

// Header component
const Header = ({ showCreateButton = true }) => (
  <header className="header">
    <div className="header-content">
      <Logo />
      {showCreateButton && (
        <button className="create-button">
          CRÉER UN GÉNÉRATEUR
        </button>
      )}
    </div>
  </header>
);

// HomePage component - Main landing page
export const HomePage = () => {
  return (
    <div className="page-container homepage">
      <div className="background-overlay"></div>
      <Header />
      
      <main className="main-content">
        <div className="hero-section">
          <div className="logo-hero">
            <div className="logo-icon-large">📝</div>
            <h1 className="hero-title">
              Bienvenue sur <span className="brand-highlight">fantastic générateur de texte</span>, un site web
              <br />
              où vous pouvez créer votre propre générateur.
            </h1>
          </div>
          
          <div className="hero-subtitle">
            <p>Cliquez simplement sur le bouton ci-dessous, commencez à ajouter des règles de génération,</p>
            <p>et vous aurez un générateur partageable en ligne. <strong>Aucune inscription nécessaire!</strong></p>
          </div>
          
          <button className="cta-button">
            CRÉER UN GÉNÉRATEUR
          </button>
        </div>
      </main>
      
      <section className="popular-section">
        <h2 className="popular-title">Générateurs Populaires</h2>
        <div className="popular-grid">
          <a href="/FancyTextGenerator" className="popular-item">Générateur de Texte Fantaisie</a>
          <a href="/TinyTextGenerator" className="popular-item">Générateur de Petit Texte</a>
          <a href="/VaporwaveTextGenerator" className="popular-item">Générateur Vaporwave</a>
          <a href="/GlitchTextGenerator" className="popular-item">Générateur de Glitch</a>
          <a href="#" className="popular-item">Générateur de Texte Inversé</a>
          <a href="#" className="popular-item">Générateur de Bulles</a>
          <a href="#" className="popular-item">Générateur de Texte Miroir</a>
          <a href="#" className="popular-item">Générateur de Carrés</a>
        </div>
      </section>
    </div>
  );
};

// Text Generator Base Component
const TextGeneratorBase = ({ title, transforms, placeholder = "Le texte normal va ici..." }) => {
  const [inputText, setInputText] = useState("");
  const [transformedTexts, setTransformedTexts] = useState([]);

  const handleInputChange = (e) => {
    const text = e.target.value;
    setInputText(text);
    
    if (text.trim()) {
      const results = transforms.map(transform => ({
        name: transform.name,
        result: transform.func(text)
      }));
      setTransformedTexts(results);
    } else {
      setTransformedTexts([]);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      // Visual feedback could be added here
    });
  };

  return (
    <div className="page-container generator-page">
      <div className="background-overlay"></div>
      <Header showCreateButton={true} />
      
      <main className="generator-main">
        <div className="generator-header">
          <h1 className="generator-title">{title}</h1>
        </div>
        
        <div className="generator-interface">
          <div className="input-section">
            <textarea
              className="input-textarea"
              value={inputText}
              onChange={handleInputChange}
              placeholder={placeholder}
              rows={15}
            />
          </div>
          
          <div className="output-section">
            <div className="output-placeholder">
              {transformedTexts.length === 0 ? (
                <p>Et le texte fantaisie apparaîtra ici...</p>
              ) : (
                <div className="output-results">
                  {transformedTexts.map((item, index) => (
                    <div key={index} className="output-item">
                      <div className="output-label">{item.name}</div>
                      <div 
                        className="output-text"
                        onClick={() => copyToClipboard(item.result)}
                        title="Cliquer pour copier"
                      >
                        {item.result}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
        
        <div className="generator-footer">
          <div className="feedback-section">
            <input 
              type="text" 
              placeholder="Suggestions pour améliorer ce générateur?" 
              className="feedback-input"
            />
            <button className="feedback-button">Envoyer</button>
          </div>
          
          <div className="generator-info">
            <p>Découvrez ceci complètement gratuit (sans inscription) <a href="#" className="info-link">Chat IA!</a></p>
            <p className="generating-text">Génération de texte fantaisie</p>
          </div>
        </div>
      </main>
    </div>
  );
};

// Text transformation functions
const fancyTransforms = [
  {
    name: "Fantaisie 1",
    func: (text) => text.split('').map(char => {
      const fancy = {
        'a': '𝓪', 'b': '𝓫', 'c': '𝓬', 'd': '𝓭', 'e': '𝓮', 'f': '𝓯', 'g': '𝓰', 'h': '𝓱', 
        'i': '𝓲', 'j': '𝓳', 'k': '𝓴', 'l': '𝓵', 'm': '𝓶', 'n': '𝓷', 'o': '𝓸', 'p': '𝓹',
        'q': '𝓺', 'r': '𝓻', 's': '𝓼', 't': '𝓽', 'u': '𝓾', 'v': '𝓿', 'w': '𝔀', 'x': '𝔁',
        'y': '𝔂', 'z': '𝔃', 'A': '𝓐', 'B': '𝓑', 'C': '𝓒', 'D': '𝓓', 'E': '𝓔', 'F': '𝓕',
        'G': '𝓖', 'H': '𝓗', 'I': '𝓘', 'J': '𝓙', 'K': '𝓚', 'L': '𝓛', 'M': '𝓜', 'N': '𝓝',
        'O': '𝓞', 'P': '𝓟', 'Q': '𝓠', 'R': '𝓡', 'S': '𝓢', 'T': '𝓣', 'U': '𝓤', 'V': '𝓥',
        'W': '𝓦', 'X': '𝓧', 'Y': '𝓨', 'Z': '𝓩'
      };
      return fancy[char] || char;
    }).join('')
  },
  {
    name: "Fantaisie 2", 
    func: (text) => text.split('').map(char => {
      const fancy = {
        'a': '𝒶', 'b': '𝒷', 'c': '𝒸', 'd': '𝒹', 'e': '𝑒', 'f': '𝒻', 'g': '𝑔', 'h': '𝒽',
        'i': '𝒾', 'j': '𝒿', 'k': '𝓀', 'l': '𝓁', 'm': '𝓂', 'n': '𝓃', 'o': '𝑜', 'p': '𝓅',
        'q': '𝓆', 'r': '𝓇', 's': '𝓈', 't': '𝓉', 'u': '𝓊', 'v': '𝓋', 'w': '𝓌', 'x': '𝓍',
        'y': '𝓎', 'z': '𝓏', 'A': '𝒜', 'B': '𝐵', 'C': '𝒞', 'D': '𝒟', 'E': '𝐸', 'F': '𝐹',
        'G': '𝒢', 'H': '𝐻', 'I': '𝐼', 'J': '𝒥', 'K': '𝒦', 'L': '𝐿', 'M': '𝑀', 'N': '𝒩',
        'O': '𝒪', 'P': '𝒫', 'Q': '𝒬', 'R': '𝑅', 'S': '𝒮', 'T': '𝒯', 'U': '𝒰', 'V': '𝒱',
        'W': '𝒲', 'X': '𝒳', 'Y': '𝒴', 'Z': '𝒵'
      };
      return fancy[char] || char;
    }).join('')
  },
  {
    name: "Gras",
    func: (text) => text.split('').map(char => {
      const bold = {
        'a': '𝗮', 'b': '𝗯', 'c': '𝗰', 'd': '𝗱', 'e': '𝗲', 'f': '𝗳', 'g': '𝗴', 'h': '𝗵',
        'i': '𝗶', 'j': '𝗷', 'k': '𝗸', 'l': '𝗹', 'm': '𝗺', 'n': '𝗻', 'o': '𝗼', 'p': '𝗽',
        'q': '𝗾', 'r': '𝗿', 's': '𝘀', 't': '𝘁', 'u': '𝘂', 'v': '𝘃', 'w': '𝘄', 'x': '𝘅',
        'y': '𝘆', 'z': '𝘇', 'A': '𝗔', 'B': '𝗕', 'C': '𝗖', 'D': '𝗗', 'E': '𝗘', 'F': '𝗙',
        'G': '𝗚', 'H': '𝗛', 'I': '𝗜', 'J': '𝗝', 'K': '𝗞', 'L': '𝗟', 'M': '𝗠', 'N': '𝗡',
        'O': '𝗢', 'P': '𝗣', 'Q': '𝗤', 'R': '𝗥', 'S': '𝗦', 'T': '𝗧', 'U': '𝗨', 'V': '𝗩',
        'W': '𝗪', 'X': '𝗫', 'Y': '𝗬', 'Z': '𝗭'
      };
      return bold[char] || char;
    }).join('')
  }
];

const tinyTransforms = [
  {
    name: "Petit Texte",
    func: (text) => text.split('').map(char => {
      const tiny = {
        'a': 'ᵃ', 'b': 'ᵇ', 'c': 'ᶜ', 'd': 'ᵈ', 'e': 'ᵉ', 'f': 'ᶠ', 'g': 'ᵍ', 'h': 'ʰ',
        'i': 'ⁱ', 'j': 'ʲ', 'k': 'ᵏ', 'l': 'ˡ', 'm': 'ᵐ', 'n': 'ⁿ', 'o': 'ᵒ', 'p': 'ᵖ',
        'q': 'ᵠ', 'r': 'ʳ', 's': 'ˢ', 't': 'ᵗ', 'u': 'ᵘ', 'v': 'ᵛ', 'w': 'ʷ', 'x': 'ˣ',
        'y': 'ʸ', 'z': 'ᶻ', 'A': 'ᴬ', 'B': 'ᴮ', 'C': 'ᶜ', 'D': 'ᴰ', 'E': 'ᴱ', 'F': 'ᶠ',
        'G': 'ᴳ', 'H': 'ᴴ', 'I': 'ᴵ', 'J': 'ᴶ', 'K': 'ᴷ', 'L': 'ᴸ', 'M': 'ᴹ', 'N': 'ᴺ',
        'O': 'ᴼ', 'P': 'ᴾ', 'Q': 'ᵠ', 'R': 'ᴿ', 'S': 'ˢ', 'T': 'ᵀ', 'U': 'ᵁ', 'V': 'ⱽ',
        'W': 'ᵂ', 'X': 'ˣ', 'Y': 'ʸ', 'Z': 'ᶻ'
      };
      return tiny[char] || char;
    }).join('')
  },
  {
    name: "Subscript",
    func: (text) => text.split('').map(char => {
      const sub = {
        'a': 'ₐ', 'e': 'ₑ', 'h': 'ₕ', 'i': 'ᵢ', 'j': 'ⱼ', 'k': 'ₖ', 'l': 'ₗ', 'm': 'ₘ',
        'n': 'ₙ', 'o': 'ₒ', 'p': 'ₚ', 'r': 'ᵣ', 's': 'ₛ', 't': 'ₜ', 'u': 'ᵤ', 'v': 'ᵥ',
        'x': 'ₓ', '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆',
        '7': '₇', '8': '₈', '9': '₉'
      };
      return sub[char] || char;
    }).join('')
  }
];

const vaporwaveTransforms = [
  {
    name: "Vaporwave",
    func: (text) => text.split('').map(char => {
      const code = char.charCodeAt(0);
      if (code >= 33 && code <= 126) {
        return String.fromCharCode(code - 33 + 0xFF01);
      }
      return char === ' ' ? '　' : char;
    }).join('')
  },
  {
    name: "Aesthetic",
    func: (text) => text.toUpperCase().split('').join(' ')
  }
];

const glitchTransforms = [
  {
    name: "Glitch 1",
    func: (text) => {
      const glitchChars = ['̸', '̴', '̵', '̶', '̷', '̸', '̹', '̺', '̻', '̼', '̽', '̾', '̿', '̀', '́'];
      return text.split('').map(char => {
        if (Math.random() > 0.7) {
          return char + glitchChars[Math.floor(Math.random() * glitchChars.length)];
        }
        return char;
      }).join('');
    }
  },
  {
    name: "Glitch 2",
    func: (text) => {
      const zalgo = ['̀', '́', '̂', '̃', '̄', '̅', '̆', '̇', '̈', '̉', '̊', '̋', '̌', '̍', '̎', '̏'];
      return text.split('').map(char => {
        const numDiacritics = Math.floor(Math.random() * 3);
        let result = char;
        for (let i = 0; i < numDiacritics; i++) {
          result += zalgo[Math.floor(Math.random() * zalgo.length)];
        }
        return result;
      }).join('');
    }
  }
];

// Generator components
export const FancyTextGenerator = () => (
  <TextGeneratorBase 
    title="Générateur de Texte Fantaisie"
    transforms={fancyTransforms}
  />
);

export const TinyTextGenerator = () => (
  <TextGeneratorBase 
    title="Générateur de Petit Texte"
    transforms={tinyTransforms}
  />
);

export const VaporwaveTextGenerator = () => (
  <TextGeneratorBase 
    title="Générateur Vaporwave"
    transforms={vaporwaveTransforms}
  />
);

export const GlitchTextGenerator = () => (
  <TextGeneratorBase 
    title="Générateur de Glitch"
    transforms={glitchTransforms}
  />
);