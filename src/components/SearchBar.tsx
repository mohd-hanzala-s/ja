import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { SearchIcon } from './ui/Icon';

interface SearchBarProps {
  placeholder?: string;
  showKbd?: boolean;
  initialValue?: string;
  autoFocus?: boolean;
}

export function SearchBar({
  placeholder = 'Search topics, frameworks, definitions…',
  showKbd = false,
  initialValue = '',
  autoFocus = false,
}: SearchBarProps) {
  const navigate = useNavigate();
  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const q = value.trim();
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : '/search');
  }

  return (
    <form className="search-box" role="search" onSubmit={onSubmit}>
      <SearchIcon className="search-box__icon" size={18} />
      <input
        className="search-box__input"
        type="search"
        placeholder={placeholder}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        autoFocus={autoFocus}
        aria-label="Search the academy"
      />
      {showKbd ? <span className="search-box__kbd">/</span> : null}
    </form>
  );
}
